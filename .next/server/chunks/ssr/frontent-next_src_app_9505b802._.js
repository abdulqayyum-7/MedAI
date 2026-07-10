module.exports = [
"[project]/frontent-next/src/app/services/billing/billing.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BillingService",
    ()=>BillingService,
    "billingService",
    ()=>billingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class BillingService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async getPublicPlans() {
        return this.get("/billing/plans/public");
    }
    async getAdminPlans() {
        return this.get("/billing/plans");
    }
    async createPlan(data) {
        return this.post("/billing/plans", data);
    }
    async updatePlan(id, data) {
        return this.patch(`/billing/plans/${id}`, data);
    }
    async deletePlan(id) {
        await this.delete(`/billing/plans/${id}`);
    }
    async getMyBilling() {
        return this.get("/billing/me");
    }
    async getMyFeatures() {
        const res = await this.get("/billing/me/features");
        return res.features;
    }
    async createSetupIntent() {
        return this.post("/billing/setup-intent");
    }
    async getPromotionQuote(planId, billingInterval, promotionCode) {
        return this.post("/billing/promotions/quote", {
            planId,
            billingInterval,
            promotionCode
        });
    }
    async subscribe(planId, billingInterval, options) {
        return this.post("/billing/subscribe", {
            planId,
            billingInterval,
            paymentMethodId: options?.paymentMethodId,
            promotionCode: options?.promotionCode
        });
    }
    async getPromotions(params) {
        const qs = params ? `?${new URLSearchParams(params)}` : "";
        return this.get(`/billing/promotions${qs}`);
    }
    async createPromotion(data) {
        return this.post("/billing/promotions", data);
    }
    async updatePromotion(id, data) {
        return this.patch(`/billing/promotions/${id}`, data);
    }
    async archivePromotion(id) {
        return this.delete(`/billing/promotions/${id}`);
    }
    async duplicatePromotion(id) {
        return this.post(`/billing/promotions/${id}/duplicate`);
    }
    async getPromotionRedemptions(id) {
        return this.get(`/billing/promotions/${id}/redemptions`);
    }
    /** @deprecated use subscribe with options */ async subscribeLegacy(planId, paymentMethodId, billingInterval) {
        return this.subscribe(planId, billingInterval, {
            paymentMethodId
        });
    }
    async cancel() {
        return this.post("/billing/cancel");
    }
    async resume() {
        return this.post("/billing/resume");
    }
    async changePlan(planId, billingInterval) {
        return this.post("/billing/change-plan", {
            planId,
            billingInterval
        });
    }
    async updatePaymentMethod(paymentMethodId) {
        return this.post("/billing/payment-method", {
            paymentMethodId
        });
    }
    async getAdminSubscriptions() {
        return this.get("/billing/admin/subscriptions");
    }
}
const billingService = new BillingService();
}),
"[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseDataService",
    ()=>BaseDataService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class BaseDataService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    /**
   * Get all items with optional filtering and pagination
   */ async getAll(params) {
        return this.get(this.endpoint, params ? params : undefined);
    }
    /**
   * Get a specific item by ID
   */ async getById(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    /**
   * Create a new item
   */ async create(data) {
        return this.post(this.endpoint, data);
    }
    /**
   * Update an existing item
   */ async update(id, data) {
        return this.patch(`${this.endpoint}/${id}`, data);
    }
    /**
   * Soft delete (typically sets inactive / isActive false)
   */ async delete(id) {
        return super.delete(`${this.endpoint}/${id}`);
    }
    /**
   * Permanently remove an item (hard delete). Backend route: DELETE {endpoint}/permanent/:id
   */ async deletePermanent(id) {
        return super.delete(`${this.endpoint}/permanent/${id}`);
    }
    /**
   * Get statistics (optional - override in subclasses if needed)
   */ async getStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/users/users.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UsersService",
    ()=>UsersService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class UsersService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/users";
    /**
   * Get users with optional filtering and pagination
   */ async getUsers(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific user by ID
   */ async getUser(id) {
        return this.getById(id);
    }
    /**
   * Create a new user
   */ async createUser(userData) {
        return this.create(userData);
    }
    /**
   * Update an existing user
   */ async updateUser(id, userData) {
        return this.update(id, userData);
    }
    /**
   * Get user statistics
   */ async getUserStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActivityLogsService",
    ()=>ActivityLogsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class ActivityLogsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/activity-log";
    async getLogs(params) {
        return this.get(this.endpoint, params);
    }
    async getLog(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async getLogDetails(id) {
        return this.get(`${this.endpoint}/${id}/details`);
    }
    async getStats() {
        return this.get(`${this.endpoint}/stats`);
    }
    async getFilterOptions() {
        return this.get(`${this.endpoint}/filters`);
    }
    async exportCsv(params) {
        const url = new URL(`${this.baseURL}${this.endpoint}/export`);
        if (params) {
            Object.entries(params).forEach(([key, value])=>{
                if (value !== undefined && value !== null && value !== "") {
                    url.searchParams.set(key, String(value));
                }
            });
        }
        const headers = {};
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const response = await fetch(url.toString(), {
            headers
        });
        if (!response.ok) {
            throw new Error(`Export failed (${response.status})`);
        }
        return response.blob();
    }
}
}),
"[project]/frontent-next/src/app/services/roles/roles.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RolesService",
    ()=>RolesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class RolesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/roles";
    /**
   * Get roles with optional filtering and pagination
   */ async getRoles(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific role by ID
   */ async getRole(id) {
        return this.getById(id);
    }
    /**
   * Create a new role
   */ async createRole(roleData) {
        return this.create(roleData);
    }
    /**
   * Update an existing role
   */ async updateRole(id, roleData) {
        return this.update(id, roleData);
    }
    /**
   * Get role statistics
   */ async getRoleStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CategoriesService",
    ()=>CategoriesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class CategoriesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/categories";
    async getCategories(params) {
        return this.getAll(params);
    }
    async getCategoriesPublic() {
        return this.get(`${this.endpoint}/public`);
    }
    async getCategory(id) {
        return this.getById(id);
    }
    async createCategory(data) {
        return this.create(data);
    }
    async updateCategory(id, data) {
        return this.update(id, data);
    }
    async getCategoryStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductsService",
    ()=>ProductsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class ProductsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/products";
    /**
   * Get products with optional filtering and pagination
   */ async getProducts(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific product by ID
   */ async getProduct(id) {
        return this.getById(id);
    }
    /**
   * Create a new product
   */ async createProduct(productData) {
        return this.create(productData);
    }
    /**
   * Update an existing product
   */ async updateProduct(id, productData) {
        return this.update(id, productData);
    }
    /**
   * Get product statistics
   */ async getProductStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SystemsService",
    ()=>SystemsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class SystemsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/systems";
    async getSystems(params) {
        return this.getAll(params);
    }
    async getSystem(id) {
        return this.getById(id);
    }
    async createSystem(data) {
        return this.create(data);
    }
    async updateSystem(id, data) {
        return this.update(id, data);
    }
    async getSystemStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductSubtypesService",
    ()=>ProductSubtypesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class ProductSubtypesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/products/subtypes";
    /**
   * Get product subtypes with optional filtering and pagination
   */ async getSubtypes(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific subtype by ID
   */ async getSubtype(id) {
        return this.getById(id);
    }
    /**
   * Create a new product subtype
   */ async createSubtype(subtypeData) {
        return this.create(subtypeData);
    }
    /**
   * Update an existing product subtype
   */ async updateSubtype(id, subtypeData) {
        return this.update(id, subtypeData);
    }
    /**
   * Get subtype statistics
   */ async getSubtypeStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TopicsService",
    ()=>TopicsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class TopicsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/content/topics";
    async getTopics(params) {
        return this.getAll(params);
    }
    async getTopic(id) {
        return this.getById(id);
    }
    async createTopic(topicData) {
        return this.create(topicData);
    }
    async updateTopic(id, topicData) {
        return this.update(id, topicData);
    }
    async getTopicStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SubtopicsService",
    ()=>SubtopicsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class SubtopicsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/content/subtopics";
    async getSubtopics(params) {
        return this.getAll(params);
    }
    async getSubtopic(id) {
        return this.getById(id);
    }
    async createSubtopic(data) {
        return this.create(data);
    }
    async updateSubtopic(id, data) {
        return this.update(id, data);
    }
    async getSubtopicStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionPapersService",
    ()=>QuestionPapersService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class QuestionPapersService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/assessments";
    /**
   * Get question papers with optional filtering and pagination
   */ async getQuestionPapers(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific question paper by ID
   */ async getQuestionPaper(id) {
        return this.getById(id);
    }
    /**
   * Create a new question paper
   */ async createQuestionPaper(questionPaperData) {
        return this.create(questionPaperData);
    }
    /**
   * Update an existing question paper
   */ async updateQuestionPaper(id, questionPaperData) {
        return this.update(id, questionPaperData);
    }
    /**
   * Get question paper statistics
   */ async getQuestionPaperStats() {
        return this.get(`${this.endpoint}/stats`);
    }
    /**
   * Get user question pool statistics (unused, incorrect, marked, omitted, correct)
   */ async getUserQuestionPoolStats(filters) {
        const queryParams = {};
        if (filters?.systemIds && filters.systemIds.length > 0) {
            queryParams.systemIds = filters.systemIds.join(",");
        }
        if (filters?.topicIds && filters.topicIds.length > 0) {
            queryParams.topicIds = filters.topicIds.join(",");
        }
        if (filters?.subtopicIds && filters.subtopicIds.length > 0) {
            queryParams.subtopicIds = filters.subtopicIds.join(",");
        }
        if (filters?.marked !== undefined) {
            queryParams.marked = filters.marked.toString();
        }
        return this.get(`${this.endpoint}/question-pool/stats`, queryParams);
    }
    /**
   * Submit an assessment. Backend computes correctness and persists answers.
   */ async submitAssessment(id, payload) {
        return this.post(`${this.endpoint}/${id}/submit`, payload);
    }
    /**
   * Get assessment results for a question paper
   */ async getAssessmentResults(id) {
        return this.get(`${this.endpoint}/${id}/results`);
    }
}
}),
"[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionPaperQuestionsService",
    ()=>QuestionPaperQuestionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class QuestionPaperQuestionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/assessments/questions";
    /**
   * Get question paper questions with optional filtering and pagination
   */ async getQuestionPaperQuestions(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific question paper question by ID
   */ async getQuestionPaperQuestion(id) {
        return this.getById(id);
    }
    /**
   * Create a new question paper question
   */ async createQuestionPaperQuestion(questionPaperQuestionData) {
        return this.create(questionPaperQuestionData);
    }
    /**
   * Update an existing question paper question
   */ async updateQuestionPaperQuestion(id, questionPaperQuestionData) {
        return this.update(id, questionPaperQuestionData);
    }
    /**
   * Delete a question paper question
   */ async deleteQuestionPaperQuestion(id) {
        return this.delete(id);
    }
    /**
   * Get question paper question statistics
   */ async getQuestionPaperQuestionStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionsService",
    ()=>QuestionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [ssr] (ecmascript)");
;
;
class QuestionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/questions";
    /**
   * Get questions with optional filtering and pagination
   */ async getQuestions(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific question by ID
   */ async getQuestion(id) {
        return this.getById(id);
    }
    /**
   * Create a new question
   */ async createQuestion(questionData) {
        return this.create(questionData);
    }
    /**
   * Update an existing question
   */ async updateQuestion(id, questionData) {
        return this.update(id, questionData);
    }
    /**
   * Get question statistics
   */ async getQuestionStats() {
        return this.get(`${this.endpoint}/stats`);
    }
    /**
   * Upload an image for question content
   */ async uploadImage(file) {
        const prepared = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["compressImageForUpload"])(file);
        const formData = new FormData();
        formData.append("image", prepared);
        // Same-origin proxy avoids Next.js 1MB API limit and nginx/Nest routing quirks in production
        const url = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:43817"}${this.endpoint}/upload-image`;
        const token = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : null;
        const response = await fetch(url, {
            method: "POST",
            headers: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : {},
            body: formData
        });
        if (!response.ok) {
            const errorData = await response.json().catch(()=>({}));
            if (response.status === 413) {
                throw new Error(`Image is too large (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(prepared.size)} compressed, was ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(file.size)}). Add nginx location for /api/questions/upload-image → port 3001, then rebuild frontend.`);
            }
            throw new Error(errorData.message || `Failed to upload image: ${response.status}`);
        }
        return response.json();
    }
    /**
   * Get hierarchical data for test creation (systems, topics, subtopics with question counts)
   */ async getTestCreationData(params) {
        const queryParams = {};
        if (params?.pool) {
            queryParams.pool = params.pool;
        }
        if (params?.marked !== undefined) {
            queryParams.marked = params.marked.toString();
        }
        return this.get(`${this.endpoint}/test-creation-data`, queryParams);
    }
    /**
   * Get filtered questions for test taking based on systems, topics, subtopics, and question pool
   */ async getFilteredQuestions(params) {
        const queryParams = {};
        if (params.systemIds && params.systemIds.length > 0) {
            queryParams.systemIds = params.systemIds.join(",");
        }
        if (params.topicIds && params.topicIds.length > 0) {
            queryParams.topicIds = params.topicIds.join(",");
        }
        if (params.subtopicIds && params.subtopicIds.length > 0) {
            queryParams.subtopicIds = params.subtopicIds.join(",");
        }
        if (params.pool) {
            queryParams.pool = params.pool;
        }
        if (params.marked !== undefined) {
            queryParams.marked = params.marked.toString();
        }
        if (params.limit) {
            queryParams.limit = params.limit;
        }
        return this.get(`${this.endpoint}/filtered`, queryParams);
    }
    /**
   * Convert DOCX text content to Markdown using OpenAI GPT-4 (backend)
   */ async convertDocxToMarkdown(htmlContent, imagePlaceholders = []) {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
        const url = `${API_BASE_URL}${this.endpoint}/convert-docx-to-markdown`;
        const token = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : null;
        const controller = new AbortController();
        const timeout = setTimeout(()=>controller.abort(), 120000); // 2 minutes
        let response;
        try {
            response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : {}
                },
                body: JSON.stringify({
                    htmlContent,
                    imagePlaceholders
                }),
                signal: controller.signal
            });
        } catch (error) {
            if (error.name === "AbortError") {
                throw new Error("DOCX conversion timed out. Please try a smaller document.");
            }
            throw error;
        } finally{
            clearTimeout(timeout);
        }
        if (!response.ok) {
            const errorData = await response.json().catch(()=>({}));
            if (response.status === 413) {
                throw new Error("Document is too large to process. Try splitting it into smaller files or removing embedded images.");
            }
            throw new Error(errorData.message || `Failed to convert DOCX: ${response.status}`);
        }
        return response.json();
    }
}
}),
"[project]/frontent-next/src/app/services/questions/question-choices.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionChoicesService",
    ()=>QuestionChoicesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [ssr] (ecmascript)");
;
class QuestionChoicesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseDataService"] {
    endpoint = "/questions/choices";
    /**
   * Get question choices with optional filtering and pagination
   */ async getQuestionChoices(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific question choice by ID
   */ async getQuestionChoice(id) {
        return this.getById(id);
    }
    /**
   * Create a new question choice
   */ async createQuestionChoice(choiceData) {
        return this.create(choiceData);
    }
    /**
   * Update an existing question choice
   */ async updateQuestionChoice(id, choiceData) {
        return this.update(id, choiceData);
    }
    /**
   * Delete a question choice
   */ async deleteQuestionChoice(id) {
        return this.delete(id);
    }
    /** Choices are removed from the database immediately (no soft-delete). */ async deletePermanent(id) {
        return this.delete(id);
    }
    /**
   * Get question choice statistics
   */ async getQuestionChoiceStats() {
        return this.get(`${this.endpoint}/stats`);
    }
}
}),
"[project]/frontent-next/src/app/services/student/types.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared types for student-facing API responses.
__turbopack_context__.s([]);
;
}),
"[project]/frontent-next/src/app/services/student/bookmarks.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bookmarksService",
    ()=>bookmarksService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class BookmarksService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    list(resourceType) {
        return this.get("/bookmarks", resourceType ? {
            resourceType
        } : undefined);
    }
    create(payload) {
        return this.post("/bookmarks", payload);
    }
    toggle(payload) {
        return this.post("/bookmarks/toggle", payload);
    }
    remove(id) {
        return this.delete(`/bookmarks/${id}`);
    }
}
const bookmarksService = new BookmarksService();
}),
"[project]/frontent-next/src/app/services/student/notes.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "notesService",
    ()=>notesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class NotesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    list(q) {
        return this.get("/notes", q);
    }
    stats() {
        return this.get("/notes/stats");
    }
    one(id) {
        return this.get(`/notes/${id}`);
    }
    create(payload) {
        return this.post("/notes", payload);
    }
    update(id, payload) {
        return this.patch(`/notes/${id}`, payload);
    }
    remove(id) {
        return this.delete(`/notes/${id}`);
    }
}
const notesService = new NotesService();
}),
"[project]/frontent-next/src/app/services/student/flashcards.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "flashcardsService",
    ()=>flashcardsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class FlashcardsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    list(q) {
        return this.get("/flashcards", q);
    }
    stats() {
        return this.get("/flashcards/stats");
    }
    one(id) {
        return this.get(`/flashcards/${id}`);
    }
    create(payload) {
        return this.post("/flashcards", payload);
    }
    update(id, payload) {
        return this.patch(`/flashcards/${id}`, payload);
    }
    remove(id) {
        return this.delete(`/flashcards/${id}`);
    }
    review(id, rating) {
        return this.post(`/flashcards/${id}/review`, {
            rating
        });
    }
}
const flashcardsService = new FlashcardsService();
}),
"[project]/frontent-next/src/app/services/student/study-plans.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studyPlansService",
    ()=>studyPlansService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class StudyPlansService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    listPlans() {
        return this.get("/study-plans");
    }
    getActive() {
        return this.get("/study-plans/active");
    }
    progress() {
        return this.get("/study-plans/progress");
    }
    createPlan(payload) {
        return this.post("/study-plans", payload);
    }
    updatePlan(id, payload) {
        return this.patch(`/study-plans/${id}`, payload);
    }
    deletePlan(id) {
        return this.delete(`/study-plans/${id}`);
    }
    listTasks(q) {
        return this.get("/study-plans/tasks/list", q);
    }
    createTask(payload) {
        return this.post("/study-plans/tasks", payload);
    }
    updateTask(id, payload) {
        return this.patch(`/study-plans/tasks/${id}`, payload);
    }
    deleteTask(id) {
        return this.delete(`/study-plans/tasks/${id}`);
    }
}
const studyPlansService = new StudyPlansService();
}),
"[project]/frontent-next/src/app/services/student/student-stats.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studentStatsService",
    ()=>studentStatsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class StudentStatsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    dashboard() {
        return this.get("/student/stats/dashboard", {
            _t: Date.now()
        });
    }
}
const studentStatsService = new StudentStatsService();
}),
"[project]/frontent-next/src/app/services/student/index.ts [ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/types.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$bookmarks$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/bookmarks.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$notes$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/notes.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$flashcards$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/flashcards.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$study$2d$plans$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/study-plans.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$student$2d$stats$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/student-stats.service.ts [ssr] (ecmascript)");
;
;
;
;
;
;
}),
"[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studentInstitutionApiService",
    ()=>studentInstitutionApiService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class StudentInstitutionApiService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    getContext() {
        return this.request("/student/institution");
    }
    listAssignments() {
        return this.request("/student/institution/assignments");
    }
    listCases(mode) {
        const q = mode ? `?mode=${encodeURIComponent(mode)}` : "";
        return this.request(`/student/institution/cases${q}`);
    }
    getCase(caseId) {
        return this.request(`/student/institution/cases/${encodeURIComponent(caseId)}`);
    }
    updateAssignmentProgress(assignmentId, body) {
        return this.request(`/student/institution/assignments/${encodeURIComponent(assignmentId)}/progress`, {
            method: "POST",
            body: JSON.stringify(body)
        });
    }
    listQuestions() {
        return this.request("/student/institution/questions");
    }
    listMessageThreads() {
        return this.request("/student/institution/messages/threads");
    }
    getThread(threadId) {
        return this.request(`/student/institution/messages/threads/${encodeURIComponent(threadId)}`);
    }
    openFacultyThread(facultyUserId) {
        return this.request(`/student/institution/messages/with-faculty/${encodeURIComponent(facultyUserId)}`, {
            method: "POST"
        });
    }
    sendMessage(threadId, content) {
        return this.request(`/student/institution/messages/threads/${encodeURIComponent(threadId)}`, {
            method: "POST",
            body: JSON.stringify({
                content
            })
        });
    }
}
const studentInstitutionApiService = new StudentInstitutionApiService();
}),
"[project]/frontent-next/src/app/services/questions/question-builder.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionBuilderService",
    ()=>QuestionBuilderService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [ssr] (ecmascript)");
;
;
/** Stay under typical nginx 50MB limit (multipart overhead included). */ const MAX_BATCH_BYTES = 40 * 1024 * 1024;
const MAX_FILES_PER_BATCH = 5;
function chunkFilesForUpload(files) {
    const batches = [];
    let current = [];
    let currentSize = 0;
    for (const file of files){
        const wouldExceedSize = currentSize + file.size > MAX_BATCH_BYTES;
        const wouldExceedCount = current.length >= MAX_FILES_PER_BATCH;
        if (current.length > 0 && (wouldExceedSize || wouldExceedCount)) {
            batches.push(current);
            current = [
                file
            ];
            currentSize = file.size;
        } else {
            current.push(file);
            currentSize += file.size;
        }
    }
    if (current.length > 0) {
        batches.push(current);
    }
    return batches;
}
class QuestionBuilderService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/question-builder";
    authHeaders() {
        const headers = {};
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return headers;
    }
    convertUrl() {
        // Same-origin proxy avoids Next.js 1MB API limit and nginx routing quirks in production
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return `${this.baseURL}${this.endpoint}/convert`;
    }
    async convertBatch(files) {
        const formData = new FormData();
        for (const file of files){
            formData.append("files", file);
        }
        const response = await fetch(this.convertUrl(), {
            method: "POST",
            headers: this.authHeaders(),
            body: formData
        });
        if (!response.ok) {
            if (response.status === 413) {
                const totalSize = files.reduce((sum, file)=>sum + file.size, 0);
                throw new Error(`Upload is too large (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(totalSize)} for ${files.length} file(s)). ` + "Try fewer files at once, or ask your admin to raise nginx client_max_body_size for /api/question-builder/convert.");
            }
            const errorData = await response.json().catch(()=>({}));
            const message = typeof errorData.message === "string" ? errorData.message : Array.isArray(errorData.message) ? errorData.message.join(". ") : "Upload failed";
            throw new Error(message);
        }
        return response.json();
    }
    async convertFiles(files) {
        const batches = chunkFilesForUpload(files);
        if (batches.length === 1) {
            return this.convertBatch(batches[0]);
        }
        const merged = {
            total: 0,
            succeeded: 0,
            failed: 0,
            results: []
        };
        for (const batch of batches){
            const response = await this.convertBatch(batch);
            merged.total += response.total;
            merged.succeeded += response.succeeded;
            merged.failed += response.failed;
            merged.results.push(...response.results);
        }
        return merged;
    }
    async getQuestion(questionId) {
        return this.get(`${this.endpoint}/preview/${questionId}`);
    }
    async fetchImageBlob(questionId, filename) {
        const response = await fetch(`${this.baseURL}${this.endpoint}/preview/${questionId}/images/${filename}`, {
            headers: this.authHeaders()
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch image ${filename}`);
        }
        return response.blob();
    }
}
}),
"[project]/frontent-next/src/app/services/realtime/use-realtime-room.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "useRealtimeEvent",
    ()=>useRealtimeEvent,
    "useRealtimeRoom",
    ()=>useRealtimeRoom
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/realtime/socket.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
function useRealtimeRoom(kind, id, handlers) {
    const handlersRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(handlers);
    handlersRef.current = handlers;
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!kind || !id) return;
        const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getSocket"])();
        if (!socket) return;
        const handle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["joinRoom"])(kind, id);
        const eventNames = Object.keys(handlersRef.current);
        const wrappers = {};
        for (const name of eventNames){
            wrappers[name] = (payload)=>{
                const fn = handlersRef.current[name];
                if (fn) fn(payload);
            };
            socket.on(name, wrappers[name]);
        }
        return ()=>{
            for (const name of eventNames){
                socket.off(name, wrappers[name]);
            }
            handle.leave();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        kind,
        id
    ]);
}
function useRealtimeEvent(event, handler) {
    const handlerRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(handler);
    handlerRef.current = handler;
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getSocket"])();
        if (!socket) return;
        const wrapped = (payload)=>handlerRef.current(payload);
        socket.on(event, wrapped);
        return ()=>{
            socket.off(event, wrapped);
        };
    }, [
        event
    ]);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/services/base/api-types.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Common API response types and interfaces
__turbopack_context__.s([]);
;
}),
"[project]/frontent-next/src/app/services/users/users.types.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
}),
"[project]/frontent-next/src/app/services/index.ts [ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Base services
__turbopack_context__.s([
    "api",
    ()=>api
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-types.ts [ssr] (ecmascript)");
// Auth services - using shared auth service
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
// Billing services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [ssr] (ecmascript)");
// Users services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.types.ts [ssr] (ecmascript)");
;
;
;
;
;
;
;
;
const api = {
    auth: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"],
    billing: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"]
};
}),
"[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Resize/compress images in the browser before upload.
 * DOCX embedded PNGs are often 2–5MB; nginx defaults to 1MB (413).
 */ __turbopack_context__.s([
    "compressImageForUpload",
    ()=>compressImageForUpload,
    "formatFileSize",
    ()=>formatFileSize
]);
const DEFAULT_MAX_BYTES = 700 * 1024;
const DEFAULT_MAX_DIMENSION = 1200;
function replaceExtension(name, ext) {
    const base = name.replace(/\.[^./\\]+$/, "") || "image";
    return `${base}${ext}`;
}
async function canvasToBlob(canvas, mimeType, quality) {
    return new Promise((resolve)=>{
        canvas.toBlob(resolve, mimeType, quality);
    });
}
async function compressImageForUpload(file, options) {
    const maxBytes = options?.maxBytes ?? DEFAULT_MAX_BYTES;
    const maxDimension = options?.maxDimension ?? DEFAULT_MAX_DIMENSION;
    const outputMime = "image/jpeg";
    const outputExt = ".jpg";
    if ("undefined" === "undefined" || !file.type.startsWith("image/")) {
        return file;
    }
    //TURBOPACK unreachable
    ;
    let bitmap;
}
function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
}),
"[project]/frontent-next/src/app/utils/question-hierarchy-display.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Maps API question relations to dashboard columns.
 * Schema: Category → Product → System → Topic → Subtopic → Question
 *
 * Columns: Subject (product/exam) · System · Category (discipline) · Topic (+ subtopic)
 */ __turbopack_context__.s([
    "getQuestionHierarchyColumns",
    ()=>getQuestionHierarchyColumns
]);
const EM = "—";
function nonEmpty(s) {
    const t = s?.trim();
    return t ? t : null;
}
function getQuestionHierarchyColumns(q) {
    if (!q) {
        return {
            subject: EM,
            system: EM,
            category: EM,
            topic: EM
        };
    }
    const productName = nonEmpty(q.product?.name) ?? nonEmpty(q.system?.product?.name);
    const systemName = nonEmpty(q.system?.name) ?? nonEmpty(q.topic?.system?.name);
    const categoryName = nonEmpty(q.category?.name) ?? nonEmpty(q.product?.category?.name) ?? nonEmpty(q.system?.product?.category?.name);
    const topicParts = [
        nonEmpty(q.topic?.name),
        nonEmpty(q.subtopic?.name)
    ].filter(Boolean);
    const topicLabel = topicParts.length ? topicParts.join(" · ") : null;
    return {
        subject: productName ?? EM,
        system: systemName ?? EM,
        category: categoryName ?? EM,
        topic: topicLabel ?? EM
    };
}
}),
"[project]/frontent-next/src/app/types/dashboard.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
}),
];

//# sourceMappingURL=frontent-next_src_app_9505b802._.js.map