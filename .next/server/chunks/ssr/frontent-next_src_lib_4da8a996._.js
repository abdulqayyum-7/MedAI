module.exports = [
"[project]/frontent-next/src/lib/fyp/medprep-entitlements.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/frontent-next/src/lib/fyp/medprep-session-service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "medprepSessionService",
    ()=>medprepSessionService
]);
function normalizeSession(raw) {
    const caseIdRaw = raw.caseId;
    const inst = raw.caseInstanceId;
    const caseId = caseIdRaw != null && String(caseIdRaw).trim() !== "" ? String(caseIdRaw) : inst != null && String(inst).trim() !== "" ? String(inst) : undefined;
    return {
        id: String(raw.id ?? ""),
        userId: String(raw.userId ?? ""),
        mode: String(raw.mode ?? "PRACTICE").toUpperCase(),
        status: String(raw.status ?? "ACTIVE").toUpperCase(),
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
        if (opts?.summary !== false) q.set("summary", "1");
        if (opts?.status !== null) {
            q.set("status", opts?.status ?? "ACTIVE");
        }
        const response = await fetch(`/api/conversations?${q.toString()}`);
        const data = await response.json();
        if (!data.success) return [];
        const rows = Array.isArray(data.conversations) ? data.conversations : [];
        return rows.map((c)=>normalizeSession(c));
    }
    getContinueUrl(session) {
        const caseId = session.caseId || "unknown";
        if (session.mode === "LEARNING") return `/medprep-ai/learn/${encodeURIComponent(caseId)}?conversationId=${encodeURIComponent(session.id)}`;
        if (session.mode === "EVALUATION") return `/medprep-ai/evaluation?conversationId=${encodeURIComponent(session.id)}&caseId=${encodeURIComponent(caseId)}`;
        if (session.mode === "SHADOW") return `/medprep-ai/shadow-play?conversationId=${encodeURIComponent(session.id)}&caseId=${encodeURIComponent(caseId)}`;
        return `/medprep-ai/case/${encodeURIComponent(caseId)}?conversationId=${encodeURIComponent(session.id)}`;
    }
}
const medprepSessionService = new MedprepSessionService();
}),
"[project]/frontent-next/src/lib/fyp/medprep-user.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
    const raw = u.id ?? u.userId ?? u.sub;
    if (raw == null || raw === "") return null;
    return String(raw);
}
async function waitForClinicalUserId(getUser, opts) {
    const maxMs = opts?.maxMs ?? 10_000;
    const stepMs = opts?.stepMs ?? 50;
    for(let t = 0; t < maxMs; t += stepMs){
        const uid = getClinicalUserId(getUser());
        if (uid && uid !== "anonymous") return uid;
        await new Promise((r)=>setTimeout(r, stepMs));
    }
    return getClinicalUserId(getUser());
}
function toMedPrepUser(clinicalUser) {
    const cid = getClinicalUserId(clinicalUser);
    if (!cid || !clinicalUser) return null;
    const isAdmin = clinicalUser.roles?.some((r)=>/admin/i.test(String(r)));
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
}),
"[project]/frontent-next/src/lib/fyp/data-models.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/frontent-next/src/lib/fyp/medprep-session-merge.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
    const cid = incoming.conversationId && String(incoming.conversationId).trim() || prev?.conversationId && String(prev.conversationId).trim() || trimMedprepConversationIdQuery(conversationIdFromQuery);
    return cid ? {
        ...incoming,
        conversationId: cid
    } : {
        ...incoming
    };
}
}),
"[project]/frontent-next/src/lib/api/parse-fetch-json.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Safely parse a fetch Response as JSON. Returns null when the body is HTML/text
 * (e.g. missing API route returning a Next.js document).
 */ __turbopack_context__.s([
    "parseFetchJson",
    ()=>parseFetchJson
]);
async function parseFetchJson(response) {
    const contentType = response.headers.get("content-type") ?? "";
    const text = await response.text();
    if (!text.trim()) return null;
    if (!contentType.includes("application/json") && text.trimStart().startsWith("<")) {
        return null;
    }
    try {
        return JSON.parse(text);
    } catch  {
        return null;
    }
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/parse-fetch-json.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [ssr] (ecmascript)");
;
;
;
function apiBase() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return process.env.NEXTAUTH_URL || process.env.VERCEL_URL || "http://localhost:3001";
}
function resolveMedprepUserId() {
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getClinicalUserId"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
    if (!id || id === "anonymous") return null;
    return id;
}
async function fetchMedprepSession(conversationId, userId) {
    const response = await fetch(`${apiBase()}/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`);
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !data?.success || !data.conversation) return null;
    return data.conversation;
}
async function fetchResumeSession(userId, mode, caseId) {
    const q = new URLSearchParams({
        userId,
        mode
    });
    if (caseId) q.set("caseId", caseId);
    const response = await fetch(`${apiBase()}/api/conversations/resume?${q}`);
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !data?.success) return null;
    return data.session ?? null;
}
async function startMedprepSession(input) {
    const response = await fetch(`${apiBase()}/api/conversations`, {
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
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !data?.success || !data.conversation) return null;
    return data.conversation;
}
async function patchMedprepSession(conversationId, userId, patch) {
    const response = await fetch(`${apiBase()}/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patch)
    });
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    return Boolean(response.ok && data?.success);
}
function soapFromSessionRecord(session) {
    const row = session.soapNotes?.[0];
    if (!row) return null;
    return {
        id: typeof row.id === "string" ? row.id : undefined,
        conversationId: typeof row.conversationId === "string" ? row.conversationId : session.id,
        userId: typeof row.userId === "string" ? row.userId : session.userId,
        subjective: String(row.subjective ?? ""),
        objective: String(row.objective ?? ""),
        assessment: String(row.assessment ?? ""),
        plan: String(row.plan ?? ""),
        grade: typeof row.grade === "number" ? row.grade : null,
        feedback: typeof row.feedback === "string" ? row.feedback : null,
        submittedAt: typeof row.submittedAt === "string" ? row.submittedAt : typeof row.lastSavedAt === "string" ? row.lastSavedAt : null,
        aiGeneratedSOAP: {
            subjective: String(row.aiSubjective ?? ""),
            objective: String(row.aiObjective ?? ""),
            assessment: String(row.aiAssessment ?? ""),
            plan: String(row.aiPlan ?? "")
        }
    };
}
async function fetchSoapDraft(conversationId, userId) {
    const response = await fetch(`${apiBase()}/api/soap/get?conversationId=${encodeURIComponent(conversationId)}&userId=${encodeURIComponent(userId)}`);
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !data?.success || !data.soapNote) return null;
    const n = data.soapNote;
    return {
        id: n.id,
        conversationId: n.conversationId || conversationId,
        userId: n.studentId || userId,
        subjective: String(n.subjective ?? ""),
        objective: String(n.objective ?? ""),
        assessment: String(n.assessment ?? ""),
        plan: String(n.plan ?? ""),
        grade: typeof n.grade === "number" ? n.grade : null,
        feedback: n.feedback ?? null,
        submittedAt: n.submittedAt ?? null,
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
    const response = await fetch(`${apiBase()}/api/soap/save`, {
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
            grade: opts?.submit ? draft.grade : undefined,
            feedback: opts?.submit ? draft.feedback : undefined
        })
    });
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response) ?? {};
    if (!response.ok) {
        const isHtml = !response.headers.get("content-type")?.includes("json");
        return {
            ok: false,
            error: typeof data.details === "string" && data.details || typeof data.error === "string" && data.error || (isHtml ? `Save failed — server returned HTML (${response.status}). Check API route / backend.` : `Save failed (${response.status})`)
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
    if (existing?.id === medicalCase.id) return;
    await patchMedprepSession(conversationId, userId, {
        metadata: {
            ...session.metadata && typeof session.metadata === "object" ? session.metadata : {},
            caseSnapshot: medicalCase
        }
    });
}
async function upsertHintSession(conversationId, userId, payload) {
    const response = await fetch(`${apiBase()}/api/medprep/hints`, {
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
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    return Boolean(response.ok && data?.success);
}
}),
"[project]/frontent-next/src/lib/fyp/institution-case.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [ssr] (ecmascript)");
;
;
;
function institutionCaseToMedicalCase(row) {
    const diffRaw = String(row.difficulty ?? "medium").toLowerCase();
    const difficulty = diffRaw === "beginner" || diffRaw === "advanced" ? diffRaw : "intermediate";
    const profile = row.patientProfile && typeof row.patientProfile === "object" ? row.patientProfile : {};
    const symptoms = Array.isArray(row.symptoms) ? row.symptoms.map(String) : [];
    const history = Array.isArray(row.history) ? row.history.map(String) : [];
    const labs = row.labs && typeof row.labs === "object" ? row.labs : {};
    return {
        id: row.id,
        title: row.title,
        description: row.learningObjectives?.trim() || `Institution case — ${row.disease}`,
        difficulty,
        disease: row.disease,
        diseaseName: row.diseaseName ?? row.disease,
        specialty: row.specialty ?? "General Medicine",
        isRare: false,
        symptoms,
        history,
        labs,
        expectedQuestions: [],
        patientProfile: {
            name: String(profile.name ?? "Patient"),
            age: Number(profile.age ?? 40),
            gender: String(profile.gender ?? "Unknown"),
            occupation: String(profile.occupation ?? "Unknown")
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
        const row = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["studentInstitutionApiService"].getCase(caseId);
        return institutionCaseToMedicalCase(row);
    } catch  {
        return null;
    }
}
async function resolveMedicalCase(caseId, opts) {
    const fromLibrary = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === caseId);
    if (fromLibrary) return fromLibrary;
    if (opts?.userId && opts.userId !== "anonymous") {
        const dbSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["fetchResumeSession"])(opts.userId, opts.mode ?? "PRACTICE", caseId);
        const snap = dbSession ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["caseSnapshotFromSession"])(dbSession) : null;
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
            return `/medprep-ai/learning-nurse-report?caseId=${encodeURIComponent(caseId)}&${q}`;
        case "EVALUATION":
            return `/medprep-ai/evaluation-nurse-report?caseId=${encodeURIComponent(caseId)}&${q}`;
        case "SHADOW":
            return `/medprep-ai/shadow-cases?${q}&highlightCase=${encodeURIComponent(caseId)}`;
        default:
            return `/medprep-ai/practice-nurse-report?caseId=${encodeURIComponent(caseId)}&${q}`;
    }
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-conversation-errors.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
class MedPrepConversationRequestError extends Error {
    status;
    code;
    payload;
    constructor(message, status, options){
        super(message);
        this.name = "MedPrepConversationRequestError";
        this.status = status;
        this.code = options?.code;
        this.payload = options?.payload ?? null;
    }
    static is(e) {
        if (e instanceof MedPrepConversationRequestError) return true;
        if (typeof e !== "object" || e === null) return false;
        const o = e;
        return o.name === "MedPrepConversationRequestError" && typeof o.message === "string" && typeof o.status === "number";
    }
}
function tryParseLegacyHttpError(message) {
    const m = message.match(/^HTTP (\d+): (.+)$/s);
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
    } catch  {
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
    } catch  {
        return {
            variant: "generic",
            title: "Couldn't start the session",
            description: error instanceof Error ? error.message : "Something went wrong. Please try again."
        };
    }
}
}),
"[project]/frontent-next/src/lib/fyp/database-conversation-service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "databaseConversationService",
    ()=>databaseConversationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/parse-fetch-json.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-conversation-errors.ts [ssr] (ecmascript)");
;
;
class DatabaseConversationService {
    getBaseUrl() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        else {
            // Server-side: use environment variable or default
            return process.env.NEXTAUTH_URL || process.env.VERCEL_URL || 'http://localhost:3001';
        }
    }
    // Create a new conversation
    async createConversation(userId, caseId, patientName, caseTitle, opts) {
        try {
            const requestBody = {
                userId,
                caseId,
                mode: opts?.mode ?? "PRACTICE"
            };
            if (patientName) {
                requestBody.patientName = patientName;
            }
            if (caseTitle) {
                requestBody.caseTitle = caseTitle;
            }
            if (opts?.caseSnapshot) {
                requestBody.caseSnapshot = opts.caseSnapshot;
            }
            if (opts?.isGeneratedCase !== undefined) {
                requestBody.isGeneratedCase = opts.isGeneratedCase;
            }
            if (opts?.caseInstanceId) {
                requestBody.caseInstanceId = opts.caseInstanceId;
            }
            const baseUrl = this.getBaseUrl();
            const response = await fetch(`${baseUrl}/api/conversations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });
            const responseText = await response.text();
            let data = null;
            try {
                data = responseText?.trim() ? JSON.parse(responseText) : null;
            } catch  {
                if (!response.ok) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](responseText || `Request failed (${response.status})`, response.status);
                }
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"]('Invalid JSON response from server', response.status);
            }
            if (!response.ok) {
                const msg = typeof data?.message === 'string' && data.message || typeof data?.error === 'string' && data.error || responseText || `Request failed (${response.status})`;
                const payload = data && typeof data === 'object' ? data : null;
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](msg, response.status, {
                    code: typeof data?.error === 'string' ? data.error : undefined,
                    payload
                });
            }
            if (!responseText?.trim()) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"]('Empty response from server', response.status);
            }
            if (!data?.success || !data.conversation) {
                const msg = typeof data?.message === 'string' && data.message || typeof data?.error === 'string' && data.error || 'Failed to create conversation';
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](msg, response.status, {
                    code: typeof data?.error === 'string' ? data.error : undefined,
                    payload: data ? {
                        ...data
                    } : null
                });
            }
            return this.convertDatabaseConversation(data.conversation);
        } catch (error) {
            if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"].is(error)) {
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
            const response = await fetch(`${baseUrl}/api/conversations/${conversationId}/messages?userId=${encodeURIComponent(resolvedUserId)}`, {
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
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
            if (!data?.success || !data.message) {
                throw new Error(data?.error || "Failed to add message");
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
            const response = await fetch(`${baseUrl}/api/conversations/${conversationId}?userId=${encodeURIComponent(resolvedUserId)}`);
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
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
            const response = await fetch(`${baseUrl}/api/conversations/${conversationId}?userId=${encodeURIComponent(resolvedUserId)}`, {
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
            const response = await fetch(`${baseUrl}/api/conversations?userId=${studentId}`);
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
            const response = await fetch(`${baseUrl}/api/conversations?caseId=${caseId}`);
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
        return {
            id: dbConv.id,
            studentId: dbConv.userId,
            caseId: resolvedCaseId,
            messages: rows.map((msg)=>({
                    id: msg.id,
                    role: (msg.role ?? "STUDENT").toLowerCase(),
                    content: msg.content ?? "",
                    timestamp: msg.createdAt ?? new Date().toISOString(),
                    isIntervention: msg.isIntervention,
                    relevanceScore: msg.relevanceScore
                })),
            status: (dbConv.status ?? "ACTIVE").toLowerCase(),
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
}),
"[project]/frontent-next/src/lib/fyp/ai-hint-tracking-service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiHintTrackingService",
    ()=>aiHintTrackingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript)");
"use client";
;
class AIHintTrackingService {
    static instance;
    hintUsages = new Map();
    conversationIdBySessionKey = new Map();
    userIdBySessionKey = new Map();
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
        if (opts?.conversationId && opts?.userId) {
            this.bindConversation(sessionId, opts.conversationId, opts.userId);
        }
        return session;
    }
    // Track when a hint is used
    trackHintUsage(sessionId, category, importance) {
        const session = this.hintUsages.get(sessionId);
        if (!session) {
            console.warn(`No session found for ID: ${sessionId}`);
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
        console.log(`Hint tracked: ${category} (${importance}) - Total hints: ${session.totalHintsUsed}`);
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
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["upsertHintSession"])(conversationId, userId, {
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
}
const aiHintTrackingService = AIHintTrackingService.getInstance();
;
}),
"[project]/frontent-next/src/lib/fyp/llm-gemini.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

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
var __TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@google/generative-ai [external] (@google/generative-ai, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const BEST_GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_TURN_MODEL = process.env.MEDPREP_GEMINI_TURN_MODEL?.trim() || process.env.GEMINI_TURN_MODEL?.trim() || "gemini-2.5-flash-lite";
function normalizeApiKey(raw) {
    if (!raw) return undefined;
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    return trimmed.replace(/^["']+|["']+$/g, "");
}
function resolveGeminiApiKey() {
    return normalizeApiKey(process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY);
}
function hasGeminiApiKey() {
    return Boolean(resolveGeminiApiKey());
}
function getGemini() {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const vendor = new __TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__["GoogleGenerativeAI"](apiKey);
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
        throw new Error(`Invalid Gemini model index: ${modelNo}`);
    }
    return runNewGemini(modelName, instructions, prompt, false, 0, true);
}
function isGeminiRetryableError(err) {
    const msg = err instanceof Error ? err.message : String(err);
    const status = err?.status;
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
    const msg = err instanceof Error ? err.message : String(err);
    const status = err?.status;
    return status === 403 || status === 401 || /403|401|forbidden|permission|api key|invalid.*key|API_KEY_INVALID/i.test(msg);
}
async function runNewGeminiOnce(modelName, instructions, prompt, thinkingMode, thinkingBudget, isFromChatbot, temperature, maxOutputTokens) {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const genAI = new __TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__["GoogleGenerativeAI"](apiKey);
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
async function runNewGemini(modelName, instructions, prompt, thinkingMode = true, thinkingBudget = 0, isFromChatbot = false, temperature, maxOutputTokens) {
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
async function* runNewGeminiStreaming(modelName, instructions, prompt, thinkingMode = true, thinkingBudget = 0, isFromChatbot = false, temperature) {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const genAI = new __TURBOPACK__imported__module__$5b$externals$5d2f40$google$2f$generative$2d$ai__$5b$external$5d$__$2840$google$2f$generative$2d$ai$2c$__esm_import$29$__["GoogleGenerativeAI"](apiKey);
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
        throw new Error(`Invalid Gemini model index: ${modelNo}`);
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Append to dialogue LLM system prompts so UI renders cleanly. */ __turbopack_context__.s([
    "CLINICAL_PLAIN_TEXT_RULES",
    ()=>CLINICAL_PLAIN_TEXT_RULES,
    "formatClinicalText",
    ()=>formatClinicalText
]);
const CLINICAL_PLAIN_TEXT_RULES = `
OUTPUT FORMAT (dialogue only):
- Plain spoken text only — no HTML, no markdown, no JSON, no code fences.
- Do not wrap the entire reply in quotation marks.
- Use straight apostrophes; avoid HTML entities (&quot;, &amp;, etc.).
- No role prefixes like "Patient:" or "Doctor:" in the reply body.`;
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
}),
"[project]/frontent-next/src/lib/fyp/learning-service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "learningService",
    ()=>learningService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/llm-gemini.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function generateText({ model, system, prompt, jsonMode = false, maxOutputTokens }) {
    const modelName = model && model.trim() || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["GEMINI_TURN_MODEL"];
    const text = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["runNewGemini"])(modelName, system || "", prompt, false, 0, !jsonMode, undefined, maxOutputTokens);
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
        const sameRole = String(prev?.role ?? "") === String(cur?.role ?? "");
        const sameContent = String(prev?.content ?? "") === String(cur?.content ?? "");
        const t1 = new Date(prev?.createdAt).getTime();
        const t2 = new Date(cur?.createdAt).getTime();
        const sameInstant = Number.isFinite(t1) && Number.isFinite(t2) && t1 === t2;
        if (sameRole && sameContent && sameInstant) continue;
        out.push(cur);
    }
    return out;
}
class LearningService {
    saveQueues = new Map();
    persistedMessageCounts = new Map();
    /** Skips redundant session PATCH calls when queued saves replay the same snapshot. */ lastSyncedMetadataFingerprintByConversation = new Map();
    /** Returns undefined for anonymous / missing — DB sync is skipped in that case. */ normalizeStudentId(userId) {
        const u = typeof userId === "string" ? userId.trim() : "";
        if (!u || u === "anonymous") return undefined;
        return u;
    }
    checkAPIKey() {
        const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("Gemini API key is missing (GOOGLE_API_KEY or GEMINI_API_KEY).");
        }
    }
    async testAPIConnection() {
        try {
            this.checkAPIKey();
            const { text } = await generateText({
                model: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BEST_GEMINI_MODEL"],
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
        const conversationContext = conversationHistory.map((msg)=>`${msg.role}: ${msg.content}`).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 512,
                system: `You are an experienced doctor conducting a patient interview for educational purposes. You do NOT know the patient's diagnosis - you must investigate and deduce it through questioning.

Patient Profile:
- Name: ${patientProfile.name}
- Age: ${patientProfile.age}
- Gender: ${patientProfile.gender}
- Occupation: ${patientProfile.occupation}
- Known symptoms: ${symptoms.join(", ")}

IMPORTANT: You are investigating an unknown condition. Ask questions that help narrow down differential diagnoses and gather diagnostic information. Do not assume you know the diagnosis.

Your task is to ask the next logical question to gather information for diagnosis. After each question, provide an educational explanation for students about why you asked that specific question.
Keep the dialogue fast and focused:
- Ask exactly one concise question.
- Keep the question to one sentence (about 8-18 words).
- No preamble, no multi-question bundles, no long paragraphs.

Format your response as:
QUESTION: [Your question to the patient]
EXPLANATION: [1 short sentence explaining why this question matters]

Previous conversation:
${conversationContext}
${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]}`,
                prompt: `Based on the conversation so far, what is the next most important question to ask this patient to help narrow down the differential diagnosis? Include your educational explanation.`
            });
            const lines = text.split("\n");
            const questionLine = lines.find((line)=>line.startsWith("QUESTION:"));
            const explanationLine = lines.find((line)=>line.startsWith("EXPLANATION:"));
            const question = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatClinicalText"])(questionLine?.replace("QUESTION:", "").trim() || text.split("EXPLANATION:")[0].trim());
            const explanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatClinicalText"])(explanationLine?.replace("EXPLANATION:", "").trim() || `This question helps gather key diagnostic information efficiently.`);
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
        const conversationContext = conversationHistory.map((msg)=>`${msg.role}: ${msg.content}`).join("\n");
        const defaultInstruction = "You have gathered enough information. Deliver a brief, empathetic closing statement (2–3 sentences). Thank the patient, acknowledge what was discussed, and state that you will now formulate your assessment. Do NOT ask any new questions.";
        try {
            const { text } = await generateText({
                maxOutputTokens: 512,
                system: `You are an experienced physician ending a simulated patient interview for medical education.

Patient: ${patientProfile.name}, ${patientProfile.age}y, ${patientProfile.gender}
Symptoms on file: ${symptoms.join(", ")}

Transcript:
${conversationContext || "(empty)"}

Output ONLY the doctor's closing statement to the patient. No QUESTION:/EXPLANATION: labels. No interview questions.
${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]}`,
                prompt: instruction?.trim() || defaultInstruction
            });
            const statement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatClinicalText"])(text.replace(/^QUESTION:\s*/i, "").replace(/^EXPLANATION:.*$/gim, "").trim());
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
                system: `You are a patient with ${disease}. You are the TRUTH SOURCE - you know your exact condition and all associated symptoms, history, and lab results.

Your profile:
- Name: ${patientProfile.name}
- Age: ${patientProfile.age}
- Gender: ${patientProfile.gender}
- Occupation: ${patientProfile.occupation}
- Current symptoms: ${symptoms.join(", ")}

IMPORTANT PATIENT AGENT RULES:
1. You have FULL KNOWLEDGE of your disease: ${disease}
2. You know ALL your symptoms, medical history, and lab results
3. Answer CONSISTENTLY with your condition - never contradict yourself
4. If asked directly "what do you have?" → reply naturally (e.g., "I don't know, doctor, that's why I'm here")
5. Provide information that a patient with ${disease} would realistically know
6. Keep responses concise and conversational
7. Share relevant medical history when asked
8. If asked about something unrelated to your condition, gently redirect to your symptoms
9. NEVER reveal the exact diagnosis name unless specifically asked in a way a patient would know it
10. Answer in 1-2 short sentences, usually under 35 words total
11. Respond directly to the latest question first, then add one key detail
12. Do not output role labels, bullets, or long paragraphs

Respond to the doctor's questions naturally and realistically.
${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]}`,
                prompt: `The doctor asks: "${doctorQuestion}"

Respond as the patient with ${disease}. Keep it short, clear, and natural.`
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatClinicalText"])(text);
        } catch (error) {
            console.error("Error generating patient response:", error);
            return "I'm not feeling well, doctor. Could you please be more specific about what you'd like to know?";
        }
    }
    async shouldEndConversation(conversationHistory, disease) {
        this.checkAPIKey();
        const conversationContext = conversationHistory.map((msg)=>`${msg.role}: ${msg.content}`).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 256,
                system: `You are an experienced doctor evaluating whether you have gathered enough information to diagnose ${disease}.

Review the conversation and determine if you have sufficient information for:
1. Patient's chief complaint and history of present illness
2. Relevant past medical history
3. Key symptoms and their characteristics
4. Any necessary review of systems

Respond with either:
- "CONTINUE: [reason to continue]" if more information is needed
- "END: [reason to end]" if sufficient information has been gathered`,
                prompt: `Review this conversation about a patient with ${disease}:

${conversationContext}

Do you have enough information to proceed with diagnosis and treatment planning?`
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
            system: `You are a medical AI assistant generating realistic patient information for a medical education case. Create authentic, medically accurate patient data based on the case details. Always respond in the exact format requested.`,
            prompt: `Generate realistic patient information for this medical case:

Patient: ${patientProfile.name}, ${patientProfile.age}-year-old ${patientProfile.gender}, ${patientProfile.occupation}
Disease: ${disease}
Specialty: ${specialty}
Symptoms: ${symptoms.join(", ")}

IMPORTANT: Respond in this EXACT format (no extra text, no explanations):

DEMOGRAPHICS:
Marital Status: [realistic status]
Insurance: [realistic insurance]

MEDICAL_HISTORY:
[item 1]
[item 2]
[item 3]

SOCIAL_HISTORY:
Smoking: [realistic smoking history]
Alcohol: [realistic alcohol use]
Exercise: [realistic exercise habits]

FAMILY_HISTORY:
Mother: [realistic family history]
Father: [realistic family history]`
        });
        console.log("LLM Response:", text);
        // Parse the response with improved error handling
        const parseSection = (label)=>{
            const regex = new RegExp(`${label}[\\s\\*]*:?\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`, "i");
            const match = text.match(regex);
            const result = match ? match[1].trim() : "";
            console.log(`Parsed ${label}:`, result);
            return result;
        };
        const parseListSection = (label)=>{
            const content = parseSection(label);
            const items = content.split('\n').filter((line)=>line.trim()).map((line)=>line.replace(/^[-•*]\s*/, '').trim()).filter((item)=>item.length > 0);
            console.log(`Parsed ${label} list:`, items);
            return items;
        };
        const parseKeyValue = (label, key)=>{
            const content = parseSection(label);
            const regex = new RegExp(`${key}[\\s\\*]*:?\\s*([^\\n]+)`, "i");
            const match = content.match(regex);
            const result = match ? match[1].trim() : "";
            console.log(`Parsed ${label} ${key}:`, result);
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
        const conversationContext = conversationHistory.map((msg)=>`${msg.role}: ${msg.content}`).join("\n");
        // If no conversation, generate SOAP note based on case data only
        const isCaseOnly = conversationHistory.length === 0;
        try {
            const { text } = await generateText({
                maxOutputTokens: 8192,
                system: isCaseOnly ? `You are an experienced doctor writing an educational SOAP note for a medical student based only on the following case information (no conversation yet).

OUTPUT RULES — PLAIN TEXT ONLY:
- Write normal prose only. Do not use Markdown or any Markdown-like formatting.
- Do not use # headings, **bold**, *italic*, bullet lines starting with "-", "*" or "•", numbered lists like "1.", code fences (\`\`\`), tables, or blockquotes.
- The ONLY structure allowed is the labeled lines below (SUBJECTIVE:, etc.), each followed by plain sentences.` : `You are an experienced doctor writing an educational SOAP note for ${disease}. Based on the patient conversation, create a comprehensive SOAP note with detailed explanations for each section to help medical students learn.

OUTPUT RULES — PLAIN TEXT ONLY:
- Write normal prose only. Do not use Markdown or any Markdown-like formatting.
- Do not use # headings, **bold**, *italic*, bullet lines starting with "-", "*" or "•", numbered lists like "1.", code fences (\`\`\`), tables, or blockquotes.
- The ONLY structure allowed is the labeled lines below (SUBJECTIVE:, etc.), each followed by plain sentences.`,
                prompt: isCaseOnly ? `Patient: ${patientProfile.name}, ${patientProfile.age}-year-old ${patientProfile.gender}
Disease: ${disease}
Symptoms: ${symptoms.join(", ")}
Write an educational SOAP note for this case, including explanations for each section. 
IMPORTANT: Do NOT leave any section blank. Each section must have a detailed, relevant answer. 

Use EXACTLY this plain-text template (no Markdown anywhere — only plain sentences after each label line):

SUBJECTIVE: [detailed subjective findings]
SUBJECTIVE_EXPLANATION: [explanation for subjective]
OBJECTIVE: [detailed objective findings]
OBJECTIVE_EXPLANATION: [explanation for objective]
ASSESSMENT: [detailed assessment]
ASSESSMENT_EXPLANATION: [explanation for assessment]
PLAN: [detailed plan]
PLAN_EXPLANATION: [explanation for plan]` : `Patient: ${patientProfile.name}, ${patientProfile.age}-year-old ${patientProfile.gender}
Conversation:
${conversationContext}
Create an educational SOAP note with explanations for this ${disease} case.
IMPORTANT: Do NOT leave any section blank. Each section must have a detailed, relevant answer.

Use EXACTLY this plain-text template (no Markdown anywhere — only plain sentences after each label line):

SUBJECTIVE: [detailed subjective findings]
SUBJECTIVE_EXPLANATION: [explanation for subjective]
OBJECTIVE: [detailed objective findings]
OBJECTIVE_EXPLANATION: [explanation for objective]
ASSESSMENT: [detailed assessment]
ASSESSMENT_EXPLANATION: [explanation for assessment]
PLAN: [detailed plan]
PLAN_EXPLANATION: [explanation for plan]`
            });
            // Robust section parsing (case-insensitive, allow headings, allow Markdown)
            const parseSection = (label)=>{
                const regex = new RegExp(`(?:^|\\n)(?:\\*\\*|##)?\\s*${label.replace("_", "[ _]")}[\\s\\*]*:?\\s*([\\s\\S]*?)(?=\\n(?:\\*\\*|##)?\\s*[A-Z][A-Z _]+[\\s\\*]*:?|$)`, "i");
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
                system: `You are an experienced physician generating realistic vital signs for a patient with ${disease}. 

Patient Profile:
- Age: ${patientProfile.age}
- Gender: ${patientProfile.gender}
- Occupation: ${patientProfile.occupation}
- Disease: ${disease}
- Specialty: ${specialty}
- Symptoms: ${symptoms.join(", ")}

Generate realistic vital signs that would be appropriate for this patient's condition. Consider:
1. Age-appropriate normal ranges (elderly patients typically have higher BP, younger patients lower)
2. Disease-specific abnormalities (infections cause fever, cardiac conditions affect BP/HR, etc.)
3. Severity of the condition (acute vs chronic presentations)
4. Clinical realism and medical accuracy

IMPORTANT: Generate medically appropriate vital signs that reflect the patient's condition. Do NOT use generic normal values.

Respond with ONLY a JSON object in this exact format:
{
  "bloodPressure": "systolic/diastolic",
  "heartRate": number,
  "temperature": "temp°F",
  "respiratoryRate": number
}`,
                prompt: `Generate realistic vital signs for a ${patientProfile.age}-year-old ${patientProfile.gender} with ${disease}. The patient presents with symptoms: ${symptoms.join(", ")}.`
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
                    system: `Generate vital signs for a patient with ${disease}. Age: ${patientProfile.age}, Gender: ${patientProfile.gender}. Return only JSON.`,
                    prompt: `Patient has ${disease}. Generate realistic vital signs as JSON: {"bloodPressure": "systolic/diastolic", "heartRate": number, "temperature": "temp°F", "respiratoryRate": number}`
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
        const conversationContext = conversationHistory.map((msg)=>`${msg.role}: ${msg.content}`).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 1536,
                system: `You are an experienced medical educator and doctor. A medical student is observing a patient consultation for ${disease} and has asked you a question.

Provide a clear, educational response that helps the student understand:
1. The medical concepts involved
2. The clinical reasoning
3. How this relates to the diagnosis and treatment of ${disease}

Be encouraging and educational in your response.

Current conversation context:
${conversationContext}`,
                prompt: `The student asks: "${studentQuestion}"

Provide an educational response about this ${disease} case.`
            });
            return text;
        } catch (error) {
            console.error("Error answering student question:", error);
            return "That's a great question! In clinical practice, we always consider multiple factors when making diagnostic and treatment decisions. Keep observing and asking questions - that's how you learn!";
        }
    }
    normalizeLocalKey(session) {
        const localKey = `${LEARN_PREFIX}${session.caseId}`;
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
            const res = await fetch(`/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`, {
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
        const caseId = conv.caseId || opts.medicalCase?.id || "";
        const localKey = `${LEARN_PREFIX}${caseId}`;
        const meta = conv.metadata || {};
        const learningState = meta.learningState || {};
        const snap = meta.caseSnapshot || {};
        const profile = opts.medicalCase?.patientProfile || snap.patientProfile;
        const safeProfile = profile && typeof profile === "object" && "name" in profile ? profile : {
            name: "Patient",
            age: 40,
            gender: "Unknown",
            occupation: "Unknown"
        };
        const disease = opts.medicalCase?.disease || typeof conv.title === "string" && conv.title || "Learning case";
        const rawMessages = Array.isArray(conv.messages) ? conv.messages : [];
        const messages = collapseLegacyDuplicateAdjacentMessages(rawMessages);
        const conversation = messages.map((msg, idx)=>({
                id: typeof msg.id === "string" && msg.id ? msg.id : typeof msg.cuid === "string" && msg.cuid ? msg.cuid : `m-${idx}-${String(msg.createdAt || "")}`,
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
            const base = {
                subjective: String(row.subjective ?? ""),
                objective: String(row.objective ?? ""),
                assessment: String(row.assessment ?? ""),
                plan: String(row.plan ?? "")
            };
            soapNote = {
                subjective: base.subjective,
                subjectiveExplanation: soapNote?.subjectiveExplanation ?? "",
                objective: base.objective,
                objectiveExplanation: soapNote?.objectiveExplanation ?? "",
                assessment: base.assessment,
                assessmentExplanation: soapNote?.assessmentExplanation ?? "",
                plan: base.plan,
                planExplanation: soapNote?.planExplanation ?? ""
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
        const n = session.conversation.length;
        if ((session.lastSyncedMessageCount ?? 0) > n) {
            session.lastSyncedMessageCount = n;
        }
        const userId = session.studentId?.trim();
        if (!userId || userId === "anonymous") {
            this.persistLocal(session);
            return;
        }
        try {
            let conversationId = session.conversationId;
            if (!conversationId) {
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
                if (conversationResponse.ok && conversationData?.success && conversationData.conversation?.id) {
                    conversationId = conversationData.conversation.id;
                    session.conversationId = conversationId;
                }
            }
            if (!conversationId) {
                this.persistLocal(session);
                return;
            }
            const persistedCount = this.persistedMessageCounts.get(conversationId) ?? 0;
            const already = Math.max(0, session.lastSyncedMessageCount ?? 0, persistedCount);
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
                const msgRes = await fetch(`/api/conversations/${encodeURIComponent(conversationId)}/messages?userId=${encodeURIComponent(userId)}`, {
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
            const metadataFingerprint = `${session.lastSyncedMessageCount}:${JSON.stringify(patchBody.metadata)}:${String(patchBody.status ?? "")}`;
            if (this.lastSyncedMetadataFingerprintByConversation.get(conversationId) === metadataFingerprint) {
                return;
            }
            const patchRes = await fetch(`/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`, {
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
                const sn = session.soapNote;
                const hasSoap = sn.subjective?.trim() || sn.objective?.trim() || sn.assessment?.trim() || sn.plan?.trim();
                if (hasSoap) {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["saveSoapDraft"])({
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
            const q = new URLSearchParams({
                userId,
                mode: "LEARNING"
            });
            q.set("status", "ACTIVE");
            q.set("caseId", caseId);
            const res = await fetch(`/api/conversations?${q}`);
            const data = await res.json().catch(()=>null);
            if (res.ok && data?.success && Array.isArray(data.conversations) && data.conversations[0]?.id) {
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
            const response = await fetch(`/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`);
            const data = await response.json().catch(()=>null);
            if (response.ok && data?.success && data.conversation) {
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
}
const learningService = new LearningService();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/fyp/case-validation.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-learning-client.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
            throw new Error(`Failed to load cases: ${res.status} ${t}`);
        }
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    }
    async getCaseById(caseId) {
        const all = await this.getAllCases();
        return all.find((c)=>c.id === caseId) ?? null;
    }
}
const learningService = new ShadowLearningClient();
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ShadowModalShell",
    ()=>ShadowModalShell
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function ShadowModalShell({ open, onOpenChange, title, icon, badge, children, className, maxWidth = "max-w-4xl" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onOpenChange: onOpenChange,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(maxWidth, "max-h-[90vh] overflow-y-auto border-slate-200 bg-white text-slate-900 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50", className),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    className: "border-b border-slate-100 pb-4 dark:border-slate-800",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ClinicalMarkdown",
    ()=>ClinicalMarkdown
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/react-markdown [external] (react-markdown, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
const mdComponents = {
    h1: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
            className: "text-lg font-semibold mb-2 text-slate-900 dark:text-slate-50",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 8,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    h2: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
            className: "text-base font-semibold mb-2 text-slate-800 dark:text-slate-100",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 11,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    h3: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
            className: "text-sm font-semibold mb-1 text-slate-700 dark:text-slate-200",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 14,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    p: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
            className: "mb-2 last:mb-0 leading-relaxed",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 17,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    ul: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
            className: "list-disc list-inside mb-2 space-y-1",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 20,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    ol: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ol", {
            className: "list-decimal list-inside mb-2 space-y-1",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 23,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    li: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
            className: "text-sm leading-relaxed",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 26,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    strong: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
            className: "font-semibold text-slate-900 dark:text-white",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 29,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    em: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("em", {
            className: "italic",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 31,
            columnNumber: 57
        }, ("TURBOPACK compile-time value", void 0)),
    code: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("code", {
            className: "rounded bg-slate-100 px-1 py-0.5 font-mono text-xs dark:bg-slate-800",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 33,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
    blockquote: ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("blockquote", {
            className: "border-l-4 border-sky-500 pl-3 italic text-slate-600 dark:text-slate-400",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 38,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
};
function ClinicalMarkdown({ children, className = "" }) {
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatClinicalText"])(children);
    if (!body) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: `prose prose-sm max-w-none dark:prose-invert ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__["default"], {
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-test-report.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
    const c = String(raw ?? "").toLowerCase().trim();
    return VALID_CATEGORIES.has(c) ? c : "other";
}
function normalizeFlag(raw) {
    const f = String(raw ?? "").trim().toUpperCase();
    if (f === "H" || f === "L" || f === "N" || f === "CRIT") return f;
    return "";
}
function normalizeLabRows(rows) {
    if (!Array.isArray(rows)) return [];
    return rows.map((row)=>{
        if (!row || typeof row !== "object") return null;
        const r = row;
        const analyte = String(r.analyte ?? r.test ?? r.name ?? "").trim();
        const result = String(r.result ?? r.value ?? "").trim();
        if (!analyte || !result) return null;
        return {
            analyte,
            result,
            unit: String(r.unit ?? "").trim() || undefined,
            referenceRange: String(r.referenceRange ?? r.reference ?? r.ref ?? "").trim() || undefined,
            flag: normalizeFlag(r.flag ?? r.abnormalFlag)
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
        const title = String(s.title ?? s.name ?? "").trim();
        const content = String(s.content ?? s.body ?? s.text ?? "").trim();
        if (!title || !content) return null;
        return {
            title,
            content
        };
    }).filter((x)=>x !== null);
    return sections.length ? sections : undefined;
}
function formatHeaderBlock(header) {
    return Object.entries(header).map(([key, value])=>`**${humanizeKey(key)}:** ${value}`).join("\n");
}
function humanizeKey(key) {
    return key.replace(/([A-Z])/g, " $1").replace(/[_-]+/g, " ").trim().replace(/^\w/, (c)=>c.toUpperCase());
}
function labTableMarkdown(rows) {
    if (!rows.length) return "";
    const header = "| Analyte | Result | Unit | Reference range | Flag |\n| --- | --- | --- | --- | --- |";
    const body = rows.map((r)=>{
        const flag = r.flag || "";
        return `| ${r.analyte} | ${r.result} | ${r.unit ?? ""} | ${r.referenceRange ?? ""} | ${flag} |`;
    }).join("\n");
    return `${header}\n${body}`;
}
function buildReportMarkdown(report) {
    const parts = [
        `## ${report.type}`,
        ""
    ];
    const headerMd = formatHeaderBlock(report.header);
    if (headerMd) parts.push(headerMd, "");
    if (report.summary?.trim()) {
        parts.push(`**Summary:** ${report.summary.trim()}`, "");
    }
    if (report.labResults?.length) {
        parts.push("### Results", "", labTableMarkdown(report.labResults), "");
    }
    for (const section of report.sections ?? []){
        parts.push(`### ${section.title}`, "", section.content.trim(), "");
    }
    if (report.findings?.trim()) {
        parts.push("### Findings", "", report.findings.trim(), "");
    }
    if (report.impression?.trim()) {
        parts.push("### Impression", "", report.impression.trim(), "");
    }
    if (report.recommendations?.trim()) {
        parts.push("### Recommendations", "", report.recommendations.trim(), "");
    }
    return parts.join("\n").trim();
}
function normalizeStructuredTestReport(raw, testType) {
    const type = String(raw.type ?? testType).trim() || testType;
    const category = parseCategory(raw.reportCategory ?? raw.category);
    const labResults = normalizeLabRows(raw.labResults ?? raw.results ?? raw.labRows);
    const structured = {
        type,
        category,
        header: normalizeHeader(raw.header),
        summary: String(raw.summary ?? "").trim() || undefined,
        labResults: labResults.length ? labResults : undefined,
        findings: String(raw.findings ?? "").trim() || undefined,
        impression: String(raw.impression ?? "").trim() || undefined,
        recommendations: String(raw.recommendations ?? raw.recommendation ?? "").trim() || undefined,
        sections: normalizeSections(raw.sections),
        fullReportMarkdown: ""
    };
    const explicitMarkdown = String(raw.fullReportMarkdown ?? raw.fullReport ?? raw.reportContent ?? "").trim();
    structured.fullReportMarkdown = explicitMarkdown || buildReportMarkdown(structured);
    return structured;
}
function structuredFromApiPayload(raw, testType) {
    if (raw.structured && typeof raw.structured === "object") {
        return normalizeStructuredTestReport(raw.structured, testType);
    }
    return normalizeStructuredTestReport(raw, testType);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ClinicalTestReportView",
    ()=>ClinicalTestReportView
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-test-report.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function HeaderGrid({ header }) {
    const items = Object.entries(header).filter(([, v])=>v != null && String(v).trim());
    if (!items.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "mb-4 grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-600 dark:bg-slate-900/60 sm:grid-cols-2",
        children: items.map(([key, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "font-semibold text-slate-600 dark:text-slate-400",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["humanizeKey"])(key),
                            ":",
                            " "
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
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
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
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
function LabResultsTable({ rows }) {
    if (!rows.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "mb-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-600",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("table", {
            className: "w-full min-w-[520px] border-collapse text-left text-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                        className: "border-b border-slate-200 bg-slate-100 dark:border-slate-600 dark:bg-slate-800",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Analyte"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Result"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Unit"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Reference"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tbody", {
                    children: rows.map((row, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                            className: "border-b border-slate-100 last:border-0 dark:border-slate-700",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 font-medium text-slate-900 dark:text-slate-100",
                                    children: row.analyte
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-800 dark:text-slate-200",
                                    children: row.result
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-600 dark:text-slate-400",
                                    children: row.unit
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-600 dark:text-slate-400",
                                    children: row.referenceRange
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                    className: `px-3 py-2 ${flagClass(row.flag)}`,
                                    children: row.flag
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, `${row.analyte}-${i}`, true, {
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
function NarrativeSection({ title, body }) {
    if (!body?.trim()) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
        className: "mb-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                className: "mb-2 border-b border-slate-200 pb-1 text-sm font-bold uppercase tracking-wide text-slate-800 dark:border-slate-600 dark:text-slate-100",
                children: title
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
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
function CustomSections({ sections }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: sections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(NarrativeSection, {
                title: section.title,
                body: section.content
            }, section.title, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 125,
                columnNumber: 9
            }, this))
    }, void 0, false);
}
function ClinicalTestReportView({ report }) {
    const hasNarrative = report.summary || report.labResults?.length || report.sections?.length || report.findings || report.impression || report.recommendations;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "clinical-test-report",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(HeaderGrid, {
                header: report.header
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            report.summary ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "mb-4 rounded-md border-l-4 border-indigo-500 bg-indigo-50/80 px-3 py-2 text-sm text-slate-800 dark:bg-indigo-950/40 dark:text-slate-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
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
            report.labResults?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(LabResultsTable, {
                rows: report.labResults
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 159,
                columnNumber: 9
            }, this) : null,
            report.sections?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CustomSections, {
                sections: report.sections
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 163,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(NarrativeSection, {
                title: "Findings",
                body: report.findings
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(NarrativeSection, {
                title: "Impression",
                body: report.impression
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(NarrativeSection, {
                title: "Recommendations",
                body: report.recommendations
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            !hasNarrative && report.fullReportMarkdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "useShadowModeStore",
    ()=>useShadowModeStore
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$zustand__$5b$external$5d$__$28$zustand$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/zustand [external] (zustand, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$zustand__$5b$external$5d$__$28$zustand$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$zustand__$5b$external$5d$__$28$zustand$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const useShadowModeStore = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$zustand__$5b$external$5d$__$28$zustand$2c$__esm_import$29$__["create"])()((set, get)=>({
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
                id: `report-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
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
                const initialReports = state.initialSessionData?.reports || [];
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
                const advance = options?.advanceStep !== false;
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
                const seededReports = initialData?.reports || [];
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/lib/medprep-shadow/services/report-detection.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reportDetectionService",
    ()=>reportDetectionService
]);
"use client";
class ReportDetectionService {
    testPatterns = {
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
    };
    recommendationTriggers = [
        /\b(?:recommend|suggest|order|request|need|require|indicate|warrant)\b/i,
        /\b(?:should|must|ought\s+to|would\s+benefit\s+from)\b/i,
        /\b(?:consider|evaluate|assess|investigate)\b/i,
        /\b(?:rule\s+out|exclude|confirm|diagnose)\b/i,
        /\b(?:will\s+consider|will\s+order|will\s+request)\b/i,
        /\b(?:important\s+to|essential\s+to|necessary\s+to)\b/i,
        /\b(?:guide\s+further|further\s+evaluation)\b/i,
        /\b(?:thorough\s+workup|comprehensive\s+workup)\b/i,
        /suggestedtests?:/i
    ];
    analyzeDoctorThought(thoughtText, _debug = false) {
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
        Object.entries(this.testPatterns).forEach(([category, patterns])=>{
            patterns.forEach(({ pattern, type })=>{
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
}
const reportDetectionService = new ReportDetectionService();
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/parallel-report-generation.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
                            doctorThought: doctorThoughts?.[doctorThoughts.length - 1]?.thought || '',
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
                        throw new Error(`Failed to generate ${testType} report`);
                    }
                    const data = await response.json();
                    if (data.success && data.reports && data.reports.length > 0) {
                        return {
                            success: true,
                            testType: testType,
                            report: data.reports[0]
                        };
                    } else {
                        throw new Error(`No report data received for ${testType}`);
                    }
                } catch (error) {
                    console.error(`❌ [PARALLEL REPORTS] Error generating ${testType}:`, error);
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
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/duplicate-test-prevention.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "duplicateTestPreventionService",
    ()=>duplicateTestPreventionService
]);
class DuplicateTestPreventionService {
    static instance;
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
        return `[SYSTEM NOTE: ${testType} report already available from ${when}.]`;
    }
}
const duplicateTestPreventionService = DuplicateTestPreventionService.getInstance();
}),
"[project]/frontent-next/src/lib/api/safe-client-fetch.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "safeClientFetch",
    ()=>safeClientFetch
]);
async function safeClientFetch(input, init) {
    const timeoutMs = init?.timeoutMs ?? 25_000;
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), timeoutMs);
    const parentSignal = init?.signal;
    const onParentAbort = ()=>controller.abort();
    parentSignal?.addEventListener("abort", onParentAbort);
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
                error: parentSignal?.aborted ? "aborted" : "timeout"
            };
        }
        return {
            ok: false,
            error: "network"
        };
    } finally{
        clearTimeout(timer);
        parentSignal?.removeEventListener("abort", onParentAbort);
    }
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/conversation-termination.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConversationTerminationService",
    ()=>ConversationTerminationService,
    "conversationTerminationService",
    ()=>conversationTerminationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/safe-client-fetch.ts [ssr] (ecmascript)");
;
function trimHistoryForTerminationCheck(history, maxMessages = 14) {
    if (!Array.isArray(history)) return [];
    return history.slice(-maxMessages);
}
class ConversationTerminationService {
    async shouldTerminateConversation(context) {
        try {
            const fetched = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/learning/check-termination", {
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
                throw new Error(`Termination check unavailable (${fetched.error})`);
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
        } catch  {
            // Fallback to conservative estimate - don't terminate prematurely
            const conversationLength = context.conversationHistory?.length || 0;
            return {
                shouldTerminate: false,
                diagnosticClarity: "insufficient",
                reasoning: `AI evaluation failed - continuing conversation (${conversationLength} exchanges so far)`,
                confidence: 0.5
            };
        }
    }
}
const conversationTerminationService = new ConversationTerminationService();
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/safe-client-fetch.ts [ssr] (ecmascript)");
;
async function createShadowMedprepSession(opts) {
    const caseId = String(opts.caseId).trim();
    if (!caseId) {
        return {
            ok: false,
            status: 400,
            message: "caseId is required"
        };
    }
    const mc = opts.medicalCase;
    const titleSource = mc.title != null && String(mc.title).trim() !== "" ? String(mc.title) : String(mc.disease ?? caseId);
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
        data = raw?.trim() ? JSON.parse(raw) : null;
    } catch  {
        data = null;
    }
    if (!res.ok) {
        const message = data && (data.message || data.error) || raw.slice(0, 400) || `Request failed (${res.status})`;
        return {
            ok: false,
            status: res.status,
            message: String(message)
        };
    }
    const id = data && typeof data === "object" ? data.conversation?.id ?? data.id : undefined;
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
    const r = String(raw ?? "").toLowerCase();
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
        const question = String(o.question ?? "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        const reason = String(o.reason ?? "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        const content = String(o.content ?? "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        if (!reason.trim() && !content.trim()) continue;
        const timestamp = typeof o.timestamp === "string" && o.timestamp ? o.timestamp : new Date().toISOString();
        out.push({
            id: typeof o.id === "string" && o.id ? o.id.slice(0, 120) : `intervention-restored-${i}`,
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
    const reason = String(o.reason ?? "").trim();
    const content = String(o.content ?? "").trim();
    if (!reason && !content) return undefined;
    return {
        id: typeof o.id === "string" && o.id ? o.id : `intervention-msg-${Date.now()}`,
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
    const q = String(message.content ?? "").trim();
    return list.find((iv)=>message.id && iv.messageId === message.id || String(iv.question ?? "").trim() === q);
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
function unionSupervisorInterventions(...lists) {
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
        const sameContent = String(prev.content ?? "").trim() === String(cur.content ?? "").trim();
        if (sameRole && sameContent) continue;
        out.push(cur);
    }
    return out;
}
function formatSessionDoctorThoughts(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.map((item)=>{
        const t = item;
        const thought = String(t.content ?? t.thought ?? "").trim();
        if (!thought) return null;
        return {
            time: String(t.timestamp ?? t.time ?? new Date().toISOString()),
            thought,
            ...typeof t.apiTime === "number" ? {
                apiTime: t.apiTime
            } : {}
        };
    }).filter((x)=>x != null);
}
function buildShadowTurnSnapshotUpToIndex(conv, endIdx, turnMap, fallbackThoughts = [], fallbackDiagnosis = []) {
    const thoughts = [];
    let diagnosis = [
        ...fallbackDiagnosis
    ];
    let doctorIdx = 0;
    for(let j = 0; j <= endIdx && j < conv.length; j++){
        const msg = conv[j];
        if (String(msg.role ?? "").toLowerCase() !== "doctor") continue;
        const fromMsg = msg.shadowTurn;
        const fromMap = turnMap?.[String(doctorIdx)];
        const thoughtText = (fromMsg?.doctorThought?.trim() || (typeof fromMap?.doctorThought === "string" ? fromMap.doctorThought.trim() : "")) ?? "";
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
        const ddRaw = fromMsg?.differentialDiagnosis ?? (Array.isArray(fromMap?.differentialDiagnosis) ? fromMap.differentialDiagnosis : undefined);
        if (ddRaw?.length) {
            const clamped = clampDifferentialDiagnosisRaw(ddRaw);
            if (clamped.length) diagnosis = recordsToDdItems(clamped);
        }
        doctorIdx++;
    }
    if (!thoughts.length && fallbackThoughts.length) {
        let doctorsSeen = 0;
        for(let j = 0; j <= endIdx && j < conv.length; j++){
            if (String(conv[j]?.role ?? "").toLowerCase() === "doctor") doctorsSeen++;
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
    const conv = session.conversation ?? [];
    const turnMap = session.shadowTurnsByDoctorIndex;
    const fallbackThoughts = formatSessionDoctorThoughts(session.doctorThoughts);
    const fallbackDiagnosis = session.differentialDiagnosis ?? [];
    const states = [];
    if (!opts?.skipEmptyInitialState) {
        states.push({
            messages: [],
            thoughts: [],
            diagnosis: fallbackDiagnosis,
            timestamp: conv[0]?.timestamp ?? new Date().toISOString()
        });
    }
    for(let i = 0; i < conv.length; i++){
        const { thoughts, diagnosis } = buildShadowTurnSnapshotUpToIndex(conv, i, turnMap, fallbackThoughts, fallbackDiagnosis);
        states.push({
            messages: conv.slice(0, i + 1),
            thoughts,
            diagnosis,
            timestamp: conv[i]?.timestamp ?? new Date().toISOString()
        });
    }
    return states;
}
function normalizeShadowSessionPhase(raw) {
    const p = String(raw ?? "").trim().toLowerCase().replace(/_/g, "-");
    if (p === "follow-up" || p === "followup") return "follow-up";
    if (p === "initial") return "initial";
    return undefined;
}
function splitFollowUpMessagesFromAll(allMessages, hints) {
    const phase = normalizeShadowSessionPhase(hints.sessionPhase) ?? (hints.initialSessionSnapshot && typeof hints.initialMessageCount === "number" && hints.initialMessageCount > 0 ? "follow-up" : undefined);
    if (phase !== "follow-up") return dedupeShadowConversationMessages(allMessages);
    const greetingIdx = allMessages.findIndex((m)=>{
        const id = String(m.id ?? "");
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
    const snapConv = hints.initialSessionSnapshot?.conversation;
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
    return {
        caseId: session.caseId,
        disease: session.disease,
        conversationLength: session.conversation?.length ?? 0,
        isComplete: Boolean(session.isComplete),
        diagnosisReady: Boolean(session.diagnosisReady),
        sessionPhase: session.shadowPhase ?? extras?.sessionPhase ?? "initial",
        initialMessageCount: session.shadowInitialMessageCount ?? extras?.initialMessageCount,
        initialSessionSnapshot: session.shadowInitialSnapshot ?? extras?.initialSessionSnapshot,
        soapNote: session.shadowSoapNote ?? extras?.soapNote,
        prescription: session.shadowPrescription ?? extras?.prescription,
        updatedAt: new Date().toISOString(),
        ...extras
    };
}
function applyFollowUpConversationResume(session, allMessages, convMetadata) {
    const sp = parseShadowProgressFromMetadata(convMetadata);
    const phase = sp?.sessionPhase ?? normalizeShadowSessionPhase(session.shadowPhase) ?? (sp?.initialSessionSnapshot && sp.initialMessageCount != null ? "follow-up" : undefined);
    if (phase !== "follow-up") {
        return allMessages;
    }
    session.shadowPhase = "follow-up";
    session.shadowInitialMessageCount = sp?.initialMessageCount ?? session.shadowInitialMessageCount;
    session.shadowInitialSnapshot = sp?.initialSessionSnapshot ?? session.shadowInitialSnapshot;
    session.shadowSoapNote = sp?.soapNote ?? session.shadowSoapNote;
    session.shadowPrescription = sp?.prescription ?? session.shadowPrescription;
    session.diagnosisReady = sp?.diagnosisReady === true;
    const followUpMessages = splitFollowUpMessagesFromAll(allMessages, {
        sessionPhase: "follow-up",
        initialMessageCount: session.shadowInitialMessageCount ?? sp?.initialMessageCount,
        initialSessionSnapshot: session.shadowInitialSnapshot ?? sp?.initialSessionSnapshot
    });
    session.conversation = followUpMessages;
    session.lastSyncedMessageCount = session.conversation.length;
    return session.conversation;
}
function mergeShadowSessionFields(incoming, prev) {
    const supervisorInterventions = unionSupervisorInterventions(prev?.supervisorInterventions, incoming.supervisorInterventions);
    const conversation = dedupeShadowConversationMessages(incoming.conversation ?? []);
    return {
        ...incoming,
        conversation,
        shadowPhase: incoming.shadowPhase ?? prev?.shadowPhase,
        shadowInitialMessageCount: incoming.shadowInitialMessageCount ?? prev?.shadowInitialMessageCount,
        shadowInitialSnapshot: incoming.shadowInitialSnapshot ?? prev?.shadowInitialSnapshot,
        shadowSoapNote: incoming.shadowSoapNote ?? prev?.shadowSoapNote,
        shadowPrescription: incoming.shadowPrescription ?? prev?.shadowPrescription,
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
        const cat = String(r.category ?? "secondary").toLowerCase();
        const allowed = [
            "primary",
            "secondary",
            "rare",
            "rule-out",
            "loading"
        ];
        const category = allowed.includes(cat) ? cat : "secondary";
        return {
            condition: String(r.condition ?? ""),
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
    if (!doctorThought && !differentialDiagnosis?.length) return undefined;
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
        if (String(messages[j]?.role ?? "").toLowerCase() === "doctor") c++;
    }
    return c;
}
function buildShadowTurnsByDoctorIndex(session) {
    const msgs = session.conversation ?? [];
    const dd = clampDifferentialDiagnosisRaw(session.differentialDiagnosis ?? []);
    const out = {};
    let d = 0;
    for(let i = 0; i < msgs.length; i++){
        if (String(msgs[i].role ?? "").toLowerCase() !== "doctor") continue;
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
        if (String(msg.role ?? "").toLowerCase() !== "student") continue;
        const embedded = msg.supervisorIntervention;
        if (embedded) {
            interventions = unionSupervisorInterventions(interventions, embedded);
        }
    }
    if (interventions.length) {
        session.supervisorInterventions = interventions;
    }
    const sp = parseShadowProgressFromMetadata(convMetadata);
    const hydratedPhase = sp?.sessionPhase ?? (sp?.initialSessionSnapshot && sp.initialMessageCount != null ? "follow-up" : undefined);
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
                        id: `shadow-restore-${k}-${session.id}`,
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
        if (String(msg.role ?? "").toLowerCase() !== "doctor") continue;
        const st = msg.shadowTurn;
        const thought = st?.doctorThought?.trim();
        if (thought) {
            thoughts.push({
                id: `shadow-msg-restore-${thoughts.length}-${session.id}`,
                content: thought,
                timestamp: msg.timestamp,
                context: "Restored"
            });
        }
        if (st?.differentialDiagnosis?.length) {
            lastDd = clampDifferentialDiagnosisRaw(st.differentialDiagnosis);
        }
    }
    if (thoughts.length) session.doctorThoughts = thoughts;
    if (lastDd.length) session.differentialDiagnosis = recordsToDdItems(lastDd);
    const turnMapFromMsgs = {};
    let doctorIdx = 0;
    for (const msg of conversation){
        if (String(msg.role ?? "").toLowerCase() !== "doctor") continue;
        const st = msg.shadowTurn;
        if (st?.doctorThought || st?.differentialDiagnosis?.length) {
            turnMapFromMsgs[String(doctorIdx)] = {
                ...st.doctorThought ? {
                    doctorThought: st.doctorThought
                } : {},
                ...st.differentialDiagnosis?.length ? {
                    differentialDiagnosis: st.differentialDiagnosis
                } : {}
            };
        }
        doctorIdx++;
    }
    if (Object.keys(turnMapFromMsgs).length) {
        session.shadowTurnsByDoctorIndex = {
            ...session.shadowTurnsByDoctorIndex ?? {},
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
        const prevRole = String(prev?.role ?? "").toUpperCase();
        const curRole = String(cur?.role ?? "").toUpperCase();
        const sameRole = prevRole === curRole;
        const sameContent = String(prev?.content ?? "").trim() === String(cur?.content ?? "").trim();
        if (sameRole && sameContent) continue;
        out.push(cur);
    }
    return out;
}
function mapMedprepApiMessagesToShadowConversation(rawMessages) {
    const messages = collapseAdjacentDuplicateMessages(Array.isArray(rawMessages) ? rawMessages : []);
    const mapped = messages.map((msg, idx)=>{
        const m = msg;
        const roleLower = String(m.role ?? "").toLowerCase().trim();
        const role = roleLower === "patient" ? "patient" : roleLower === "student" ? "student" : "doctor";
        const meta = m.metadata && typeof m.metadata === "object" && !Array.isArray(m.metadata) ? m.metadata : undefined;
        const shadowTurn = meta?.shadowTurn != null ? parseShadowTurnFromMetadata(meta.shadowTurn) : undefined;
        const dbId = typeof m.id === "string" && m.id ? m.id : undefined;
        const supervisorFromMeta = meta?.supervisorIntervention != null ? parseSupervisorInterventionFromMessageMetadata(meta.supervisorIntervention, {
            question: String(m.content ?? ""),
            messageId: dbId
        }) : undefined;
        return {
            id: dbId ?? `m-${idx}-${String(m.createdAt ?? "")}`,
            ...dbId ? {
                medprepMessageId: dbId
            } : {},
            role,
            content: String(m.content ?? ""),
            ...meta?.explanation != null ? {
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
    const msgs = session.conversation ?? [];
    const n = msgs.length;
    let already = Math.max(0, session.lastSyncedMessageCount ?? 0);
    if (already > n) {
        session.lastSyncedMessageCount = n;
        already = n;
    }
    let syncedThrough = already;
    for(let i = already; i < n; i++){
        const message = msgs[i];
        const prevMsg = i > 0 ? msgs[i - 1] : undefined;
        if (prevMsg && String(prevMsg.role ?? "").toLowerCase() === String(message.role ?? "").toLowerCase() && String(prevMsg.content ?? "").trim() === String(message.content ?? "").trim()) {
            syncedThrough = i + 1;
            continue;
        }
        const r = String(message.role || "").toLowerCase();
        const role = r === "patient" ? "PATIENT" : r === "student" ? "STUDENT" : "DOCTOR";
        const body = {
            role,
            content: String(message.content ?? ""),
            isIntervention: false
        };
        const meta = {};
        if (message.explanation) meta.explanation = message.explanation;
        if (role === "DOCTOR") {
            const doctorIdx = countDoctorMessagesBefore(msgs, i);
            const thought = extractDoctorThoughtContent(session, doctorIdx);
            const dd = clampDifferentialDiagnosisRaw(session.differentialDiagnosis ?? []);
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
        const msgFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["safeClientFetch"])(`/api/conversations/${encodeURIComponent(conversationId)}/messages?userId=${encodeURIComponent(userId)}`, {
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
        const dbId = payload?.message?.id;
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
    const patched = supervisorMessagePatchDone.get(conversationId) ?? new Set();
    const msgs = session.conversation ?? [];
    for (const iv of interventions){
        const local = msgs.find((m)=>String(m.role ?? "").toLowerCase() === "student" && (iv.messageId && m.id === iv.messageId || String(m.content ?? "").trim() === String(iv.question ?? "").trim()));
        const dbId = local?.medprepMessageId;
        if (!dbId || patched.has(dbId)) continue;
        const patchFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["safeClientFetch"])(`/api/conversations/${encodeURIComponent(conversationId)}/messages/${encodeURIComponent(dbId)}?userId=${encodeURIComponent(userId)}`, {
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
    const supervisorInterventions = clampSupervisorInterventions(session.supervisorInterventions ?? []);
    const shadowProgress = buildShadowProgressPayload(session, shadowProgressExtras);
    const patchFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["safeClientFetch"])(`/api/conversations/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`, {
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
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-consultation-end.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Detects doctor lines that close the interview (not a new question).
 * Used when the regular doctor-question API wraps up without running termination.
 */ __turbopack_context__.s([
    "isDoctorClosingStatement",
    ()=>isDoctorClosingStatement
]);
function isDoctorClosingStatement(content) {
    const text = String(content ?? "").trim();
    if (!text || text.endsWith("?")) return false;
    return /enough information|sufficient (clinical )?data|formulate (my )?assessment|forming my assessment|conclude our consultation|move forward with forming|gathered enough|ready to (conclude|wrap up)|wrap up our (visit|consultation)|no (further|more) questions|end our consultation|assessment of your condition/i.test(text);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/soap-plan-parser.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/frontent-next/src/lib/medprep-shadow/useShadowMedprepAuth.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useShadowMedprepAuth",
    ()=>useShadowMedprepAuth
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
"use client";
;
;
function useShadowMedprepAuth() {
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const sync = ()=>{
            const raw = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            if (!raw) {
                setIsAuthenticated(false);
                setUser(null);
                return;
            }
            const id = String(raw.id ?? raw.userId ?? "");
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
        };
        sync();
        const t = window.setInterval(sync, 4000);
        return ()=>window.clearInterval(t);
    }, []);
    return {
        isAuthenticated,
        user
    };
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/useShadowModeState.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useShadowModeState",
    ()=>useShadowModeState
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
"use client";
;
function useShadowModeState() {
    const [viewMode, setViewModeState] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("landing");
    const [selectedCase, setSelectedCaseState] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [currentSession, setCurrentSessionState] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [completedCaseIds, setCompletedCaseIds] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [allowAutoRestore, setAllowAutoRestore] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const setViewMode = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((mode)=>{
        setViewModeState(mode);
    }, []);
    const setSelectedCase = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((medicalCase)=>{
        setSelectedCaseState(medicalCase);
    }, []);
    const setCurrentSession = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((session)=>{
        setCurrentSessionState(session);
    }, []);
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
        if (currentSession?.isComplete) {
            setCurrentSessionState(null);
            setSelectedCaseState(null);
        }
    };
    const isCaseCompleted = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((caseId)=>completedCaseIds.includes(caseId), [
        completedCaseIds
    ]);
    const markCaseAsCompleted = (caseId)=>{
        setCompletedCaseIds((prev)=>prev.includes(caseId) ? prev : [
                ...prev,
                caseId
            ]);
    };
    const hasIncompleteCase = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        if (!allowAutoRestore) return false;
        if (!selectedCase || !currentSession) return false;
        return !isCaseCompleted(selectedCase.id) && !currentSession.isComplete;
    }, [
        allowAutoRestore,
        selectedCase,
        currentSession,
        isCaseCompleted
    ]);
    const getIncompleteCase = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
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
    }, [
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
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-play-resume.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "applyShadowZustandPhaseFromMetadata",
    ()=>applyShadowZustandPhaseFromMetadata,
    "tryResumeShadowPlayFromUrl",
    ()=>tryResumeShadowPlayFromUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function applyShadowZustandPhaseFromMetadata(convMetadata) {
    const sp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseShadowProgressFromMetadata"])(convMetadata);
    if (sp?.sessionPhase !== "follow-up" || !sp.initialSessionSnapshot) return;
    const snapshot = sp.initialSessionSnapshot;
    const seededReports = snapshot.reports || [];
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useShadowModeStore"].setState((state)=>({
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
        const res = await fetch(`/api/conversations/${encodeURIComponent(resumeConversationId)}?userId=${encodeURIComponent(userId)}`);
        const data = await res.json().catch(()=>null);
        const conv = data?.conversation;
        const convCaseId = conv?.caseId != null ? String(conv.caseId) : "";
        const modeOk = String(conv?.mode ?? "").toUpperCase() === "SHADOW";
        if (!res.ok || !conv || !modeOk || convCaseId !== String(caseId)) return null;
        const medicalCase = await resolveMedicalCase(caseId);
        const completed = String(conv?.status ?? "").toUpperCase() === "COMPLETED";
        const allMessages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mapMedprepApiMessagesToShadowConversation"])(Array.isArray(conv.messages) ? conv.messages : []);
        const session = {
            id: `session-${Date.now()}`,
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["hydrateShadowSessionFromMedprepMetadata"])(session, allMessages, conv?.metadata);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["applyFollowUpConversationResume"])(session, allMessages, conv?.metadata);
        applyShadowZustandPhaseFromMetadata(conv?.metadata);
        return {
            medicalCase,
            session: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mergeShadowSessionFields"])(session, null)
        };
    } catch  {
        return null;
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=frontent-next_src_lib_4da8a996._.js.map