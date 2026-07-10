(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BillingService",
    ()=>BillingService,
    "billingService",
    ()=>billingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class BillingService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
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
        return this.patch("/billing/plans/".concat(id), data);
    }
    async deletePlan(id) {
        await this.delete("/billing/plans/".concat(id));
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
            paymentMethodId: options === null || options === void 0 ? void 0 : options.paymentMethodId,
            promotionCode: options === null || options === void 0 ? void 0 : options.promotionCode
        });
    }
    async getPromotions(params) {
        const qs = params ? "?".concat(new URLSearchParams(params)) : "";
        return this.get("/billing/promotions".concat(qs));
    }
    async createPromotion(data) {
        return this.post("/billing/promotions", data);
    }
    async updatePromotion(id, data) {
        return this.patch("/billing/promotions/".concat(id), data);
    }
    async archivePromotion(id) {
        return this.delete("/billing/promotions/".concat(id));
    }
    async duplicatePromotion(id) {
        return this.post("/billing/promotions/".concat(id, "/duplicate"));
    }
    async getPromotionRedemptions(id) {
        return this.get("/billing/promotions/".concat(id, "/redemptions"));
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseDataService",
    ()=>BaseDataService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class BaseDataService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    /**
   * Get all items with optional filtering and pagination
   */ async getAll(params) {
        return this.get(this.endpoint, params ? params : undefined);
    }
    /**
   * Get a specific item by ID
   */ async getById(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    /**
   * Create a new item
   */ async create(data) {
        return this.post(this.endpoint, data);
    }
    /**
   * Update an existing item
   */ async update(id, data) {
        return this.patch("".concat(this.endpoint, "/").concat(id), data);
    }
    /**
   * Soft delete (typically sets inactive / isActive false)
   */ async delete(id) {
        return super.delete("".concat(this.endpoint, "/").concat(id));
    }
    /**
   * Permanently remove an item (hard delete). Backend route: DELETE {endpoint}/permanent/:id
   */ async deletePermanent(id) {
        return super.delete("".concat(this.endpoint, "/permanent/").concat(id));
    }
    /**
   * Get statistics (optional - override in subclasses if needed)
   */ async getStats() {
        return this.get("".concat(this.endpoint, "/stats"));
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UsersService",
    ()=>UsersService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class UsersService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/users");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActivityLogsService",
    ()=>ActivityLogsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class ActivityLogsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async getLogs(params) {
        return this.get(this.endpoint, params);
    }
    async getLog(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async getLogDetails(id) {
        return this.get("".concat(this.endpoint, "/").concat(id, "/details"));
    }
    async getStats() {
        return this.get("".concat(this.endpoint, "/stats"));
    }
    async getFilterOptions() {
        return this.get("".concat(this.endpoint, "/filters"));
    }
    async exportCsv(params) {
        const url = new URL("".concat(this.baseURL).concat(this.endpoint, "/export"));
        if (params) {
            Object.entries(params).forEach((param)=>{
                let [key, value] = param;
                if (value !== undefined && value !== null && value !== "") {
                    url.searchParams.set(key, String(value));
                }
            });
        }
        const headers = {};
        if ("TURBOPACK compile-time truthy", 1) {
            const token = localStorage.getItem("authToken");
            if (token) {
                headers.Authorization = "Bearer ".concat(token);
            }
        }
        const response = await fetch(url.toString(), {
            headers
        });
        if (!response.ok) {
            throw new Error("Export failed (".concat(response.status, ")"));
        }
        return response.blob();
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/activity-log");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/roles/roles.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RolesService",
    ()=>RolesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class RolesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/roles");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/categories/categories.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CategoriesService",
    ()=>CategoriesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class CategoriesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
    async getCategories(params) {
        return this.getAll(params);
    }
    async getCategoriesPublic() {
        return this.get("".concat(this.endpoint, "/public"));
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/categories");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/products/products.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductsService",
    ()=>ProductsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class ProductsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/products");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SystemsService",
    ()=>SystemsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class SystemsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/systems");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductSubtypesService",
    ()=>ProductSubtypesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class ProductSubtypesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/products/subtypes");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/content/topics.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TopicsService",
    ()=>TopicsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class TopicsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/content/topics");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/content/subtopics.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SubtopicsService",
    ()=>SubtopicsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class SubtopicsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/content/subtopics");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionPapersService",
    ()=>QuestionPapersService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class QuestionPapersService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    /**
   * Get user question pool statistics (unused, incorrect, marked, omitted, correct)
   */ async getUserQuestionPoolStats(filters) {
        const queryParams = {};
        if ((filters === null || filters === void 0 ? void 0 : filters.systemIds) && filters.systemIds.length > 0) {
            queryParams.systemIds = filters.systemIds.join(",");
        }
        if ((filters === null || filters === void 0 ? void 0 : filters.topicIds) && filters.topicIds.length > 0) {
            queryParams.topicIds = filters.topicIds.join(",");
        }
        if ((filters === null || filters === void 0 ? void 0 : filters.subtopicIds) && filters.subtopicIds.length > 0) {
            queryParams.subtopicIds = filters.subtopicIds.join(",");
        }
        if ((filters === null || filters === void 0 ? void 0 : filters.marked) !== undefined) {
            queryParams.marked = filters.marked.toString();
        }
        return this.get("".concat(this.endpoint, "/question-pool/stats"), queryParams);
    }
    /**
   * Submit an assessment. Backend computes correctness and persists answers.
   */ async submitAssessment(id, payload) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/submit"), payload);
    }
    /**
   * Get assessment results for a question paper
   */ async getAssessmentResults(id) {
        return this.get("".concat(this.endpoint, "/").concat(id, "/results"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/assessments");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionPaperQuestionsService",
    ()=>QuestionPaperQuestionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class QuestionPaperQuestionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/assessments/questions");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionsService",
    ()=>QuestionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [client] (ecmascript)");
;
;
;
class QuestionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    /**
   * Upload an image for question content
   */ async uploadImage(file) {
        const prepared = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["compressImageForUpload"])(file);
        const formData = new FormData();
        formData.append("image", prepared);
        // Same-origin proxy avoids Next.js 1MB API limit and nginx/Nest routing quirks in production
        const url = ("TURBOPACK compile-time truthy", 1) ? "/api/questions/upload-image" : "TURBOPACK unreachable";
        const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("authToken") : "TURBOPACK unreachable";
        const response = await fetch(url, {
            method: "POST",
            headers: token ? {
                Authorization: "Bearer ".concat(token)
            } : {},
            body: formData
        });
        if (!response.ok) {
            const errorData = await response.json().catch(()=>({}));
            if (response.status === 413) {
                throw new Error("Image is too large (".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFileSize"])(prepared.size), " compressed, was ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFileSize"])(file.size), "). Add nginx location for /api/questions/upload-image → port 3001, then rebuild frontend."));
            }
            throw new Error(errorData.message || "Failed to upload image: ".concat(response.status));
        }
        return response.json();
    }
    /**
   * Get hierarchical data for test creation (systems, topics, subtopics with question counts)
   */ async getTestCreationData(params) {
        const queryParams = {};
        if (params === null || params === void 0 ? void 0 : params.pool) {
            queryParams.pool = params.pool;
        }
        if ((params === null || params === void 0 ? void 0 : params.marked) !== undefined) {
            queryParams.marked = params.marked.toString();
        }
        return this.get("".concat(this.endpoint, "/test-creation-data"), queryParams);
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
        return this.get("".concat(this.endpoint, "/filtered"), queryParams);
    }
    /**
   * Convert DOCX text content to Markdown using OpenAI GPT-4 (backend)
   */ async convertDocxToMarkdown(htmlContent) {
        let imagePlaceholders = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
        const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
        const url = "".concat(API_BASE_URL).concat(this.endpoint, "/convert-docx-to-markdown");
        const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("authToken") : "TURBOPACK unreachable";
        const controller = new AbortController();
        const timeout = setTimeout(()=>controller.abort(), 120000); // 2 minutes
        let response;
        try {
            response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...token ? {
                        Authorization: "Bearer ".concat(token)
                    } : {}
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
            throw new Error(errorData.message || "Failed to convert DOCX: ".concat(response.status));
        }
        return response.json();
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/questions");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionChoicesService",
    ()=>QuestionChoicesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class QuestionChoicesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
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
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/questions/choices");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared types for student-facing API responses.
__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/bookmarks.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bookmarksService",
    ()=>bookmarksService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class BookmarksService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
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
        return this.delete("/bookmarks/".concat(id));
    }
}
const bookmarksService = new BookmarksService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/notes.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "notesService",
    ()=>notesService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class NotesService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    list(q) {
        return this.get("/notes", q);
    }
    stats() {
        return this.get("/notes/stats");
    }
    one(id) {
        return this.get("/notes/".concat(id));
    }
    create(payload) {
        return this.post("/notes", payload);
    }
    update(id, payload) {
        return this.patch("/notes/".concat(id), payload);
    }
    remove(id) {
        return this.delete("/notes/".concat(id));
    }
}
const notesService = new NotesService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/flashcards.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "flashcardsService",
    ()=>flashcardsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class FlashcardsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    list(q) {
        return this.get("/flashcards", q);
    }
    stats() {
        return this.get("/flashcards/stats");
    }
    one(id) {
        return this.get("/flashcards/".concat(id));
    }
    create(payload) {
        return this.post("/flashcards", payload);
    }
    update(id, payload) {
        return this.patch("/flashcards/".concat(id), payload);
    }
    remove(id) {
        return this.delete("/flashcards/".concat(id));
    }
    review(id, rating) {
        return this.post("/flashcards/".concat(id, "/review"), {
            rating
        });
    }
}
const flashcardsService = new FlashcardsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/study-plans.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studyPlansService",
    ()=>studyPlansService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class StudyPlansService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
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
        return this.patch("/study-plans/".concat(id), payload);
    }
    deletePlan(id) {
        return this.delete("/study-plans/".concat(id));
    }
    listTasks(q) {
        return this.get("/study-plans/tasks/list", q);
    }
    createTask(payload) {
        return this.post("/study-plans/tasks", payload);
    }
    updateTask(id, payload) {
        return this.patch("/study-plans/tasks/".concat(id), payload);
    }
    deleteTask(id) {
        return this.delete("/study-plans/tasks/".concat(id));
    }
}
const studyPlansService = new StudyPlansService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/student-stats.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studentStatsService",
    ()=>studentStatsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class StudentStatsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    dashboard() {
        return this.get("/student/stats/dashboard", {
            _t: Date.now()
        });
    }
}
const studentStatsService = new StudentStatsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/student/index.ts [client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/types.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$bookmarks$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/bookmarks.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$notes$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/notes.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$flashcards$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/flashcards.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$study$2d$plans$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/study-plans.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$student$2f$student$2d$stats$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/student/student-stats.service.ts [client] (ecmascript)");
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
"[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studentInstitutionApiService",
    ()=>studentInstitutionApiService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class StudentInstitutionApiService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    getContext() {
        return this.request("/student/institution");
    }
    listAssignments() {
        return this.request("/student/institution/assignments");
    }
    listCases(mode) {
        const q = mode ? "?mode=".concat(encodeURIComponent(mode)) : "";
        return this.request("/student/institution/cases".concat(q));
    }
    getCase(caseId) {
        return this.request("/student/institution/cases/".concat(encodeURIComponent(caseId)));
    }
    updateAssignmentProgress(assignmentId, body) {
        return this.request("/student/institution/assignments/".concat(encodeURIComponent(assignmentId), "/progress"), {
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
        return this.request("/student/institution/messages/threads/".concat(encodeURIComponent(threadId)));
    }
    openFacultyThread(facultyUserId) {
        return this.request("/student/institution/messages/with-faculty/".concat(encodeURIComponent(facultyUserId)), {
            method: "POST"
        });
    }
    sendMessage(threadId, content) {
        return this.request("/student/institution/messages/threads/".concat(encodeURIComponent(threadId)), {
            method: "POST",
            body: JSON.stringify({
                content
            })
        });
    }
}
const studentInstitutionApiService = new StudentInstitutionApiService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/questions/question-builder.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionBuilderService",
    ()=>QuestionBuilderService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [client] (ecmascript)");
;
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
class QuestionBuilderService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    authHeaders() {
        const headers = {};
        if ("TURBOPACK compile-time truthy", 1) {
            const token = localStorage.getItem("authToken");
            if (token) headers.Authorization = "Bearer ".concat(token);
        }
        return headers;
    }
    convertUrl() {
        // Same-origin proxy avoids Next.js 1MB API limit and nginx routing quirks in production
        if ("TURBOPACK compile-time truthy", 1) {
            return "/api/question-builder/convert";
        }
        //TURBOPACK unreachable
        ;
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
                throw new Error("Upload is too large (".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$utils$2f$compress$2d$image$2d$for$2d$upload$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFileSize"])(totalSize), " for ").concat(files.length, " file(s)). ") + "Try fewer files at once, or ask your admin to raise nginx client_max_body_size for /api/question-builder/convert.");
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
        return this.get("".concat(this.endpoint, "/preview/").concat(questionId));
    }
    async fetchImageBlob(questionId, filename) {
        const response = await fetch("".concat(this.baseURL).concat(this.endpoint, "/preview/").concat(questionId, "/images/").concat(filename), {
            headers: this.authHeaders()
        });
        if (!response.ok) {
            throw new Error("Failed to fetch image ".concat(filename));
        }
        return response.blob();
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/question-builder");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/realtime/use-realtime-room.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRealtimeEvent",
    ()=>useRealtimeEvent,
    "useRealtimeRoom",
    ()=>useRealtimeRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/realtime/socket.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
function useRealtimeRoom(kind, id, handlers) {
    _s();
    const handlersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(handlers);
    handlersRef.current = handlers;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRealtimeRoom.useEffect": ()=>{
            if (!kind || !id) return;
            const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getSocket"])();
            if (!socket) return;
            const handle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["joinRoom"])(kind, id);
            const eventNames = Object.keys(handlersRef.current);
            const wrappers = {};
            for (const name of eventNames){
                wrappers[name] = ({
                    "useRealtimeRoom.useEffect": (payload)=>{
                        const fn = handlersRef.current[name];
                        if (fn) fn(payload);
                    }
                })["useRealtimeRoom.useEffect"];
                socket.on(name, wrappers[name]);
            }
            return ({
                "useRealtimeRoom.useEffect": ()=>{
                    for (const name of eventNames){
                        socket.off(name, wrappers[name]);
                    }
                    handle.leave();
                }
            })["useRealtimeRoom.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useRealtimeRoom.useEffect"], [
        kind,
        id
    ]);
}
_s(useRealtimeRoom, "FhqBF17iOhSSnLKJ3kYEN2bNzIA=");
function useRealtimeEvent(event, handler) {
    _s1();
    const handlerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(handler);
    handlerRef.current = handler;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRealtimeEvent.useEffect": ()=>{
            const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getSocket"])();
            if (!socket) return;
            const wrapped = {
                "useRealtimeEvent.useEffect.wrapped": (payload)=>handlerRef.current(payload)
            }["useRealtimeEvent.useEffect.wrapped"];
            socket.on(event, wrapped);
            return ({
                "useRealtimeEvent.useEffect": ()=>{
                    socket.off(event, wrapped);
                }
            })["useRealtimeEvent.useEffect"];
        }
    }["useRealtimeEvent.useEffect"], [
        event
    ]);
}
_s1(useRealtimeEvent, "XokF2HeTMWEXgUyqZ7UwF0qDGtM=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/api-types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Common API response types and interfaces
__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/users/users.types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/index.ts [client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Base services
__turbopack_context__.s([
    "api",
    ()=>api
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-types.ts [client] (ecmascript)");
// Auth services - using shared auth service
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
// Billing services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)");
// Users services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.types.ts [client] (ecmascript)");
;
;
;
;
;
;
;
;
const api = {
    auth: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"],
    billing: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/utils/compress-image-for-upload.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
    return "".concat(base).concat(ext);
}
async function canvasToBlob(canvas, mimeType, quality) {
    return new Promise((resolve)=>{
        canvas.toBlob(resolve, mimeType, quality);
    });
}
async function compressImageForUpload(file, options) {
    var _options_maxBytes;
    const maxBytes = (_options_maxBytes = options === null || options === void 0 ? void 0 : options.maxBytes) !== null && _options_maxBytes !== void 0 ? _options_maxBytes : DEFAULT_MAX_BYTES;
    var _options_maxDimension;
    const maxDimension = (_options_maxDimension = options === null || options === void 0 ? void 0 : options.maxDimension) !== null && _options_maxDimension !== void 0 ? _options_maxDimension : DEFAULT_MAX_DIMENSION;
    const outputMime = "image/jpeg";
    const outputExt = ".jpg";
    if ("object" === "undefined" || !file.type.startsWith("image/")) {
        return file;
    }
    if (file.size <= maxBytes * 0.75) {
        return file;
    }
    let bitmap = null;
    try {
        bitmap = await createImageBitmap(file);
        let width = bitmap.width;
        let height = bitmap.height;
        let scale = Math.min(1, maxDimension / Math.max(width, height, 1));
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return file;
        const redraw = ()=>{
            canvas.width = width;
            canvas.height = height;
            ctx.drawImage(bitmap, 0, 0, width, height);
        };
        redraw();
        let quality = 0.88;
        let blob = null;
        for(let attempt = 0; attempt < 10; attempt++){
            blob = await canvasToBlob(canvas, outputMime, quality);
            if (blob && blob.size <= maxBytes) break;
            if (attempt % 2 === 1) {
                scale *= 0.85;
                width = Math.max(1, Math.round(bitmap.width * scale));
                height = Math.max(1, Math.round(bitmap.height * scale));
                redraw();
            } else {
                quality = Math.max(0.45, quality - 0.08);
            }
        }
        if (!blob || blob.size > maxBytes * 1.1) {
            return file;
        }
        return new File([
            blob
        ], replaceExtension(file.name, outputExt), {
            type: outputMime,
            lastModified: Date.now()
        });
    } catch (e) {
        return file;
    } finally{
        var _bitmap_close;
        bitmap === null || bitmap === void 0 ? void 0 : (_bitmap_close = bitmap.close) === null || _bitmap_close === void 0 ? void 0 : _bitmap_close.call(bitmap);
    }
}
function formatFileSize(bytes) {
    if (bytes < 1024) return "".concat(bytes, " B");
    if (bytes < 1024 * 1024) return "".concat((bytes / 1024).toFixed(1), " KB");
    return "".concat((bytes / (1024 * 1024)).toFixed(1), " MB");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/utils/question-hierarchy-display.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
    const t = s === null || s === void 0 ? void 0 : s.trim();
    return t ? t : null;
}
function getQuestionHierarchyColumns(q) {
    var _q_product, _q_system_product, _q_system, _q_system1, _q_topic_system, _q_topic, _q_category, _q_product_category, _q_product1, _q_system_product_category, _q_system_product1, _q_system2, _q_topic1, _q_subtopic;
    if (!q) {
        return {
            subject: EM,
            system: EM,
            category: EM,
            topic: EM
        };
    }
    var _nonEmpty;
    const productName = (_nonEmpty = nonEmpty((_q_product = q.product) === null || _q_product === void 0 ? void 0 : _q_product.name)) !== null && _nonEmpty !== void 0 ? _nonEmpty : nonEmpty((_q_system = q.system) === null || _q_system === void 0 ? void 0 : (_q_system_product = _q_system.product) === null || _q_system_product === void 0 ? void 0 : _q_system_product.name);
    var _nonEmpty1;
    const systemName = (_nonEmpty1 = nonEmpty((_q_system1 = q.system) === null || _q_system1 === void 0 ? void 0 : _q_system1.name)) !== null && _nonEmpty1 !== void 0 ? _nonEmpty1 : nonEmpty((_q_topic = q.topic) === null || _q_topic === void 0 ? void 0 : (_q_topic_system = _q_topic.system) === null || _q_topic_system === void 0 ? void 0 : _q_topic_system.name);
    var _nonEmpty2, _ref;
    const categoryName = (_ref = (_nonEmpty2 = nonEmpty((_q_category = q.category) === null || _q_category === void 0 ? void 0 : _q_category.name)) !== null && _nonEmpty2 !== void 0 ? _nonEmpty2 : nonEmpty((_q_product1 = q.product) === null || _q_product1 === void 0 ? void 0 : (_q_product_category = _q_product1.category) === null || _q_product_category === void 0 ? void 0 : _q_product_category.name)) !== null && _ref !== void 0 ? _ref : nonEmpty((_q_system2 = q.system) === null || _q_system2 === void 0 ? void 0 : (_q_system_product1 = _q_system2.product) === null || _q_system_product1 === void 0 ? void 0 : (_q_system_product_category = _q_system_product1.category) === null || _q_system_product_category === void 0 ? void 0 : _q_system_product_category.name);
    const topicParts = [
        nonEmpty((_q_topic1 = q.topic) === null || _q_topic1 === void 0 ? void 0 : _q_topic1.name),
        nonEmpty((_q_subtopic = q.subtopic) === null || _q_subtopic === void 0 ? void 0 : _q_subtopic.name)
    ].filter(Boolean);
    const topicLabel = topicParts.length ? topicParts.join(" · ") : null;
    return {
        subject: productName !== null && productName !== void 0 ? productName : EM,
        system: systemName !== null && systemName !== void 0 ? systemName : EM,
        category: categoryName !== null && categoryName !== void 0 ? categoryName : EM,
        topic: topicLabel !== null && topicLabel !== void 0 ? topicLabel : EM
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/types/dashboard.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_431dfdb2._.js.map