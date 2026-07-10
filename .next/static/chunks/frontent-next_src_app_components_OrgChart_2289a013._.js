(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/OrgChart/org-chart-data.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialOrgData",
    ()=>initialOrgData
]);
const initialOrgData = {
    organizationName: "Corporate Organization",
    description: "Complex organizational hierarchy with multiple departments and reporting structures",
    hierarchy: [
        {
            id: "ceo",
            role: "CEO",
            name: "Sebastian Bennett",
            children: [
                {
                    id: "cto",
                    role: "CTO",
                    name: "Alfredo Torres",
                    children: [
                        {
                            id: "eng-manager1",
                            role: "ENG MANAGER",
                            name: "Phyllis Schwaiger",
                            children: [
                                {
                                    id: "senior-dev1",
                                    role: "SENIOR DEV",
                                    name: "Matt Zhang",
                                    children: [
                                        {
                                            id: "dev1",
                                            role: "DEVELOPER",
                                            name: "Murad Naser"
                                        },
                                        {
                                            id: "dev2",
                                            role: "DEVELOPER",
                                            name: "Sarah Johnson"
                                        }
                                    ]
                                },
                                {
                                    id: "senior-dev2",
                                    role: "SENIOR DEV",
                                    name: "Alex Chen",
                                    children: [
                                        {
                                            id: "dev3",
                                            role: "DEVELOPER",
                                            name: "Emily Davis"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: "eng-manager2",
                            role: "ENG MANAGER",
                            name: "Michael Brown",
                            children: [
                                {
                                    id: "senior-dev3",
                                    role: "SENIOR DEV",
                                    name: "Lisa Wang"
                                }
                            ]
                        }
                    ]
                },
                {
                    id: "cfo",
                    role: "CFO",
                    name: "Donna Stroupe",
                    children: [
                        {
                            id: "finance-manager",
                            role: "FINANCE MANAGER",
                            name: "Bailey Dupont",
                            children: [
                                {
                                    id: "accountant1",
                                    role: "ACCOUNTANT",
                                    name: "Samira Hadid",
                                    children: [
                                        {
                                            id: "intern1",
                                            role: "INTERN",
                                            name: "Howard Ong"
                                        }
                                    ]
                                },
                                {
                                    id: "accountant2",
                                    role: "ACCOUNTANT",
                                    name: "Richard Sanchez",
                                    children: [
                                        {
                                            id: "intern2",
                                            role: "INTERN",
                                            name: "Chiaki Sato"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: "hr-manager",
                            role: "HR MANAGER",
                            name: "Jennifer Lee",
                            children: [
                                {
                                    id: "hr-specialist1",
                                    role: "HR SPECIALIST",
                                    name: "David Kim"
                                },
                                {
                                    id: "hr-specialist2",
                                    role: "HR SPECIALIST",
                                    name: "Maria Garcia"
                                }
                            ]
                        }
                    ]
                },
                {
                    id: "cmo",
                    role: "CMO",
                    name: "Juliana Silva",
                    children: [
                        {
                            id: "marketing-manager",
                            role: "MARKETING MANAGER",
                            name: "Francois Mercer",
                            children: [
                                {
                                    id: "marketing-specialist1",
                                    role: "MARKETING SPECIALIST",
                                    name: "Kyrie Petrakis",
                                    children: [
                                        {
                                            id: "intern3",
                                            role: "INTERN",
                                            name: "Dani Martinez"
                                        }
                                    ]
                                },
                                {
                                    id: "marketing-specialist2",
                                    role: "MARKETING SPECIALIST",
                                    name: "Robert Taylor"
                                }
                            ]
                        },
                        {
                            id: "sales-manager",
                            role: "SALES MANAGER",
                            name: "Patricia Williams",
                            children: [
                                {
                                    id: "sales-rep1",
                                    role: "SALES REP",
                                    name: "James Anderson"
                                },
                                {
                                    id: "sales-rep2",
                                    role: "SALES REP",
                                    name: "Linda Thompson"
                                },
                                {
                                    id: "sales-rep3",
                                    role: "SALES REP",
                                    name: "Christopher Moore"
                                }
                            ]
                        }
                    ]
                },
                {
                    id: "coo",
                    role: "COO",
                    name: "Thomas White",
                    children: [
                        {
                            id: "ops-manager",
                            role: "OPS MANAGER",
                            name: "Nancy Harris",
                            children: [
                                {
                                    id: "ops-coordinator1",
                                    role: "OPS COORDINATOR",
                                    name: "Daniel Martinez"
                                },
                                {
                                    id: "ops-coordinator2",
                                    role: "OPS COORDINATOR",
                                    name: "Karen Clark"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/utils/hierarchy-utils.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildHierarchyMap",
    ()=>buildHierarchyMap,
    "createNewArrayStructure",
    ()=>createNewArrayStructure,
    "findNodeInHierarchy",
    ()=>findNodeInHierarchy,
    "findNodePath",
    ()=>findNodePath,
    "findParent",
    ()=>findParent,
    "flattenHierarchy",
    ()=>flattenHierarchy,
    "isDescendant",
    ()=>isDescendant
]);
function flattenHierarchy(nodes, parentId) {
    let level = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
    const flatNodes = [];
    nodes.forEach((node)=>{
        const flatNode = {
            id: node.id,
            role: node.role,
            name: node.name,
            parentId,
            level
        };
        flatNodes.push(flatNode);
        if (node.children && node.children.length > 0) {
            const childNodes = flattenHierarchy(node.children, node.id, level + 1);
            flatNodes.push(...childNodes);
        }
    });
    return flatNodes;
}
function buildHierarchyMap(flatNodes) {
    const hierarchy = new Map();
    flatNodes.forEach((node)=>{
        const parentId = node.parentId || "root";
        if (!hierarchy.has(parentId)) {
            hierarchy.set(parentId, []);
        }
        hierarchy.get(parentId).push(node);
    });
    return hierarchy;
}
function findNodeInHierarchy(nodes, nodeId) {
    for (const node of nodes){
        if (node.id === nodeId) return node;
        if (node.children) {
            const found = findNodeInHierarchy(node.children, nodeId);
            if (found) return found;
        }
    }
    return null;
}
function findParent(nodes, childId) {
    let parent = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
    for (const node of nodes){
        if (node.id === childId) return parent;
        if (node.children) {
            const found = findParent(node.children, childId, node);
            if (found !== null) return found;
        }
    }
    return null;
}
function findNodePath(nodes, targetId) {
    let path = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    for(let i = 0; i < nodes.length; i++){
        const node = nodes[i];
        if (!node) continue;
        if (node.id === targetId) {
            return [
                ...path,
                {
                    array: nodes,
                    index: i
                }
            ];
        }
        if (node.children && node.children.length > 0) {
            const found = findNodePath(node.children, targetId, [
                ...path,
                {
                    array: nodes,
                    index: i
                }
            ]);
            if (found) return found;
        }
    }
    return null;
}
function createNewArrayStructure(nodes) {
    return nodes.map((node)=>{
        const newNode = {
            ...node
        };
        if (node.children && node.children.length > 0) {
            newNode.children = createNewArrayStructure(node.children);
        }
        return newNode;
    });
}
function isDescendant(nodes, ancestorId, descendantId) {
    const ancestor = findNodeInHierarchy(nodes, ancestorId);
    if (!ancestor || !ancestor.children) return false;
    if (ancestor.children.some((child)=>child.id === descendantId)) return true;
    return ancestor.children.some((child)=>isDescendant(nodes, child.id, descendantId));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CANVAS_PADDING",
    ()=>CANVAS_PADDING,
    "CONNECTION_STROKE_WIDTH",
    ()=>CONNECTION_STROKE_WIDTH,
    "FONT_SIZE",
    ()=>FONT_SIZE,
    "FONT_SIZE_NAME_HORIZONTAL",
    ()=>FONT_SIZE_NAME_HORIZONTAL,
    "FONT_SIZE_NAME_VERTICAL",
    ()=>FONT_SIZE_NAME_VERTICAL,
    "FONT_SIZE_TITLE_HORIZONTAL",
    ()=>FONT_SIZE_TITLE_HORIZONTAL,
    "FONT_SIZE_TITLE_VERTICAL",
    ()=>FONT_SIZE_TITLE_VERTICAL,
    "LEVEL_START_Y",
    ()=>LEVEL_START_Y,
    "NODE_HEIGHT_HORIZONTAL",
    ()=>NODE_HEIGHT_HORIZONTAL,
    "NODE_HEIGHT_VERTICAL",
    ()=>NODE_HEIGHT_VERTICAL,
    "NODE_HORIZONTAL_GAP_HORIZONTAL",
    ()=>NODE_HORIZONTAL_GAP_HORIZONTAL,
    "NODE_HORIZONTAL_GAP_VERTICAL",
    ()=>NODE_HORIZONTAL_GAP_VERTICAL,
    "NODE_VERTICAL_GAP_HORIZONTAL",
    ()=>NODE_VERTICAL_GAP_HORIZONTAL,
    "NODE_VERTICAL_GAP_VERTICAL",
    ()=>NODE_VERTICAL_GAP_VERTICAL,
    "NODE_WIDTH_HORIZONTAL",
    ()=>NODE_WIDTH_HORIZONTAL,
    "NODE_WIDTH_VERTICAL",
    ()=>NODE_WIDTH_VERTICAL,
    "TITLE_HEIGHT_VERTICAL",
    ()=>TITLE_HEIGHT_VERTICAL,
    "TITLE_WIDTH_HORIZONTAL",
    ()=>TITLE_WIDTH_HORIZONTAL,
    "nodeColors",
    ()=>nodeColors
]);
const FONT_SIZE = 35;
const TITLE_HEIGHT_VERTICAL = 60; // Height of title section in vertical layout
const NODE_WIDTH_VERTICAL = 400; // Width for vertical layout
const NODE_HEIGHT_VERTICAL = 180; // Height for vertical layout (increased)
const NODE_HORIZONTAL_GAP_VERTICAL = 50; // Horizontal gap for vertical layout
const NODE_VERTICAL_GAP_VERTICAL = 200; // Vertical gap for vertical layout (increased)
const FONT_SIZE_TITLE_VERTICAL = FONT_SIZE; // Font size for title in vertical layout
const TITLE_WIDTH_HORIZONTAL = 380; // Width of title section in horizontal layout (50% of NODE_WIDTH_HORIZONTAL)
const NODE_WIDTH_HORIZONTAL = 750; // Width for horizontal layout (increased)
const NODE_HEIGHT_HORIZONTAL = 100; // Height for horizontal layout
const NODE_HORIZONTAL_GAP_HORIZONTAL = 200; // Horizontal gap for horizontal layout
const NODE_VERTICAL_GAP_HORIZONTAL = 60; // Vertical gap for horizontal layout
const FONT_SIZE_TITLE_HORIZONTAL = FONT_SIZE; // Font size for title in horizontal layout
const FONT_SIZE_NAME_VERTICAL = FONT_SIZE; // Font size for name in vertical layout
const FONT_SIZE_NAME_HORIZONTAL = FONT_SIZE; // Font size for name in horizontal layout
const LEVEL_START_Y = 100;
const CANVAS_PADDING = 100;
const CONNECTION_STROKE_WIDTH = 6; // Stroke width for connection lines
const nodeColors = [
    {
        header: "from-violet-600 to-violet-700",
        body: "bg-violet-50"
    },
    {
        header: "from-cyan-600 to-cyan-700",
        body: "bg-cyan-50"
    },
    {
        header: "from-blue-600 to-blue-700",
        body: "bg-blue-50"
    },
    {
        header: "from-purple-600 to-purple-700",
        body: "bg-purple-50"
    },
    {
        header: "from-amber-600 to-amber-700",
        body: "bg-amber-50"
    },
    {
        header: "from-red-600 to-red-700",
        body: "bg-red-50"
    },
    {
        header: "from-pink-600 to-pink-700",
        body: "bg-pink-50"
    },
    {
        header: "from-green-600 to-green-700",
        body: "bg-green-50"
    },
    {
        header: "from-indigo-600 to-indigo-700",
        body: "bg-indigo-50"
    },
    {
        header: "from-teal-600 to-teal-700",
        body: "bg-teal-50"
    },
    {
        header: "from-orange-600 to-orange-700",
        body: "bg-orange-50"
    },
    {
        header: "from-rose-600 to-rose-700",
        body: "bg-rose-50"
    },
    {
        header: "from-emerald-600 to-emerald-700",
        body: "bg-emerald-50"
    },
    {
        header: "from-slate-600 to-slate-700",
        body: "bg-slate-50"
    },
    {
        header: "from-stone-600 to-stone-700",
        body: "bg-stone-50"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/utils/layout-utils.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildConnections",
    ()=>buildConnections,
    "calculateCanvasDimensions",
    ()=>calculateCanvasDimensions,
    "calculatePositions",
    ()=>calculatePositions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/utils/hierarchy-utils.ts [client] (ecmascript)");
;
;
function calculatePositions(flatNodes) {
    let isHorizontal = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    if (isHorizontal) {
        return calculatePositionsHorizontal(flatNodes);
    } else {
        return calculatePositionsVertical(flatNodes);
    }
}
function calculatePositionsVertical(flatNodes) {
    const positions = new Map();
    const hierarchy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildHierarchyMap"])(flatNodes);
    const nodeMap = new Map(flatNodes.map((n)=>[
            n.id,
            n
        ]));
    // Find root nodes (nodes without parentId)
    const rootNodes = flatNodes.filter((n)=>!n.parentId);
    if (rootNodes.length === 0) return positions;
    // Helper to recursively adjust all descendants
    const adjustSubtree = (nodeId, offset)=>{
        const currentPos = positions.get(nodeId);
        if (currentPos) {
            positions.set(nodeId, {
                ...currentPos,
                x: currentPos.x + offset
            });
        }
        const children = hierarchy.get(nodeId) || [];
        children.forEach((child)=>{
            adjustSubtree(child.id, offset);
        });
    };
    // Helper to get the actual bounds of a subtree (min and max X)
    const getSubtreeBounds = (nodeId)=>{
        const pos = positions.get(nodeId);
        if (!pos) return {
            minX: 0,
            maxX: 0
        };
        let minX = pos.x;
        let maxX = pos.x + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
        const children = hierarchy.get(nodeId) || [];
        children.forEach((child)=>{
            const childBounds = getSubtreeBounds(child.id);
            minX = Math.min(minX, childBounds.minX);
            maxX = Math.max(maxX, childBounds.maxX);
        });
        return {
            minX,
            maxX
        };
    };
    // Recursive function to calculate positions
    const calculateNodePosition = (nodeId, level, startX)=>{
        const node = nodeMap.get(nodeId);
        if (!node) return {
            x: startX,
            width: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"]
        };
        const children = hierarchy.get(nodeId) || [];
        if (children.length === 0) {
            // Leaf node - position at startX
            const x = startX;
            const y = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_VERTICAL"]);
            positions.set(nodeId, {
                x,
                y
            });
            return {
                x,
                width: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"]
            };
        }
        // If there's only one child, center it directly below the parent
        if (children.length === 1) {
            // Position the parent at startX
            const parentX = startX;
            const parentY = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_VERTICAL"]);
            positions.set(nodeId, {
                x: parentX,
                y: parentY
            });
            // Calculate child subtree width first (recursively, starting at 0)
            const childPos = calculateNodePosition(children[0].id, level + 1, 0);
            // Center the child directly below the parent
            const parentCenterX = parentX + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"] / 2;
            const centeredChildX = parentCenterX - __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"] / 2;
            // Get the child's current position and adjust it
            const childCurrentPos = positions.get(children[0].id);
            if (childCurrentPos) {
                const offset = centeredChildX - childCurrentPos.x;
                // Adjust the child and all its descendants
                adjustSubtree(children[0].id, offset);
            }
            // COMPACTION: Always return NODE_WIDTH for single-child nodes
            return {
                x: parentX,
                width: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"]
            };
        }
        // Multiple children - calculate positions for all children
        let currentX = startX;
        let totalChildrenWidth = 0;
        const childPositions = [];
        // First pass: position all children compactly
        children.forEach((child)=>{
            const childPos = calculateNodePosition(child.id, level + 1, currentX);
            childPositions.push({
                ...childPos,
                id: child.id
            });
            currentX += __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_VERTICAL"];
            totalChildrenWidth += __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
        });
        // Second pass: fix overlaps by checking actual bounds and adjusting
        for(let i = 1; i < childPositions.length; i++){
            const prevChild = childPositions[i - 1];
            const currentChild = childPositions[i];
            const prevBounds = getSubtreeBounds(prevChild.id);
            const currentBounds = getSubtreeBounds(currentChild.id);
            // Check if there's overlap or insufficient gap
            const actualGap = currentBounds.minX - prevBounds.maxX;
            const requiredGap = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_VERTICAL"];
            if (actualGap < requiredGap) {
                // Shift this child and all subsequent children
                const shiftAmount = requiredGap - actualGap;
                for(let j = i; j < childPositions.length; j++){
                    adjustSubtree(childPositions[j].id, shiftAmount);
                    childPositions[j].x += shiftAmount;
                }
            }
        }
        // Position parent in the center of its children based on actual bounds
        const firstChildBounds = getSubtreeBounds(childPositions[0].id);
        const lastChildBounds = getSubtreeBounds(childPositions[childPositions.length - 1].id);
        const actualMinX = firstChildBounds.minX;
        const actualMaxX = lastChildBounds.maxX;
        const centerX = (actualMinX + actualMaxX) / 2;
        const x = centerX - __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"] / 2;
        const y = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_VERTICAL"]);
        positions.set(nodeId, {
            x,
            y
        });
        // Return the actual width based on bounds
        const actualWidth = actualMaxX - actualMinX;
        return {
            x: actualMinX,
            width: Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"], actualWidth)
        };
    };
    // Calculate from all root nodes - start from 0
    let totalRootWidth = 0;
    rootNodes.forEach((rootNode)=>{
        const rootPos = calculateNodePosition(rootNode.id, 0, totalRootWidth);
        totalRootWidth += rootPos.width + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_VERTICAL"];
    });
    // Find the actual bounds of all nodes
    let minX = Infinity;
    let maxX = -Infinity;
    positions.forEach((pos)=>{
        minX = Math.min(minX, pos.x);
        maxX = Math.max(maxX, pos.x + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"]);
    });
    // Calculate offset to ensure all nodes are visible (pad left side)
    const leftPadding = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CANVAS_PADDING"];
    const offset = leftPadding - minX;
    // Apply offset to all positions
    positions.forEach((pos, nodeId)=>{
        positions.set(nodeId, {
            ...pos,
            x: pos.x + offset
        });
    });
    return positions;
}
function calculatePositionsHorizontal(flatNodes) {
    const positions = new Map();
    const hierarchy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildHierarchyMap"])(flatNodes);
    const nodeMap = new Map(flatNodes.map((n)=>[
            n.id,
            n
        ]));
    // Find root nodes (nodes without parentId)
    const rootNodes = flatNodes.filter((n)=>!n.parentId);
    if (rootNodes.length === 0) return positions;
    // Helper to recursively adjust all descendants vertically
    const adjustSubtree = (nodeId, offset)=>{
        const currentPos = positions.get(nodeId);
        if (currentPos) {
            positions.set(nodeId, {
                ...currentPos,
                y: currentPos.y + offset
            });
        }
        const children = hierarchy.get(nodeId) || [];
        children.forEach((child)=>{
            adjustSubtree(child.id, offset);
        });
    };
    // Helper to get the actual bounds of a subtree (min and max Y)
    const getSubtreeBounds = (nodeId)=>{
        const pos = positions.get(nodeId);
        if (!pos) return {
            minY: 0,
            maxY: 0
        };
        let minY = pos.y;
        let maxY = pos.y + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"];
        const children = hierarchy.get(nodeId) || [];
        children.forEach((child)=>{
            const childBounds = getSubtreeBounds(child.id);
            minY = Math.min(minY, childBounds.minY);
            maxY = Math.max(maxY, childBounds.maxY);
        });
        return {
            minY,
            maxY
        };
    };
    // Recursive function to calculate positions (horizontal layout)
    const calculateNodePosition = (nodeId, level, startY)=>{
        const node = nodeMap.get(nodeId);
        if (!node) return {
            y: startY,
            height: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"]
        };
        const children = hierarchy.get(nodeId) || [];
        if (children.length === 0) {
            // Leaf node - position at startY
            const y = startY;
            const x = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_HORIZONTAL"]);
            positions.set(nodeId, {
                x,
                y
            });
            return {
                y,
                height: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"]
            };
        }
        // If there's only one child, center it directly to the right of the parent
        if (children.length === 1) {
            // Position the parent at startY
            const parentY = startY;
            const parentX = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_HORIZONTAL"]);
            positions.set(nodeId, {
                x: parentX,
                y: parentY
            });
            // Calculate child subtree height first (recursively, starting at 0)
            const childPos = calculateNodePosition(children[0].id, level + 1, 0);
            // Center the child directly to the right of the parent
            const parentCenterY = parentY + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] / 2;
            const centeredChildY = parentCenterY - __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] / 2;
            // Get the child's current position and adjust it
            const childCurrentPos = positions.get(children[0].id);
            if (childCurrentPos) {
                const offset = centeredChildY - childCurrentPos.y;
                // Adjust the child and all its descendants
                adjustSubtree(children[0].id, offset);
            }
            // COMPACTION: Always return NODE_HEIGHT for single-child nodes
            return {
                y: parentY,
                height: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"]
            };
        }
        // Multiple children - calculate positions for all children
        let currentY = startY;
        let totalChildrenHeight = 0;
        const childPositions = [];
        // First pass: position all children compactly
        children.forEach((child)=>{
            const childPos = calculateNodePosition(child.id, level + 1, currentY);
            childPositions.push({
                ...childPos,
                id: child.id
            });
            currentY += __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_HORIZONTAL"];
            totalChildrenHeight += __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"];
        });
        // Second pass: fix overlaps by checking actual bounds and adjusting
        for(let i = 1; i < childPositions.length; i++){
            const prevChild = childPositions[i - 1];
            const currentChild = childPositions[i];
            const prevBounds = getSubtreeBounds(prevChild.id);
            const currentBounds = getSubtreeBounds(currentChild.id);
            // Check if there's overlap or insufficient gap
            const actualGap = currentBounds.minY - prevBounds.maxY;
            const requiredGap = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_HORIZONTAL"];
            if (actualGap < requiredGap) {
                // Shift this child and all subsequent children
                const shiftAmount = requiredGap - actualGap;
                for(let j = i; j < childPositions.length; j++){
                    adjustSubtree(childPositions[j].id, shiftAmount);
                    childPositions[j].y += shiftAmount;
                }
            }
        }
        // Position parent in the center of its children based on actual bounds
        const firstChildBounds = getSubtreeBounds(childPositions[0].id);
        const lastChildBounds = getSubtreeBounds(childPositions[childPositions.length - 1].id);
        const actualMinY = firstChildBounds.minY;
        const actualMaxY = lastChildBounds.maxY;
        const centerY = (actualMinY + actualMaxY) / 2;
        const y = centerY - __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] / 2;
        const x = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["LEVEL_START_Y"] + level * (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HORIZONTAL_GAP_HORIZONTAL"]);
        positions.set(nodeId, {
            x,
            y
        });
        // Return the actual height based on bounds
        const actualHeight = actualMaxY - actualMinY;
        return {
            y: actualMinY,
            height: Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"], actualHeight)
        };
    };
    // Calculate from all root nodes - start from 0
    let totalRootHeight = 0;
    rootNodes.forEach((rootNode)=>{
        const rootPos = calculateNodePosition(rootNode.id, 0, totalRootHeight);
        totalRootHeight += rootPos.height + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_VERTICAL_GAP_HORIZONTAL"];
    });
    // Find the actual bounds of all nodes
    let minY = Infinity;
    let maxY = -Infinity;
    positions.forEach((pos)=>{
        minY = Math.min(minY, pos.y);
        maxY = Math.max(maxY, pos.y + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"]);
    });
    // Calculate offset to ensure all nodes are visible (pad top side)
    const topPadding = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CANVAS_PADDING"];
    const offset = topPadding - minY;
    // Apply offset to all positions
    positions.forEach((pos, nodeId)=>{
        positions.set(nodeId, {
            ...pos,
            y: pos.y + offset
        });
    });
    return positions;
}
function buildConnections(flatNodes, positions) {
    const connections = [];
    flatNodes.forEach((node)=>{
        if (node.parentId) {
            const fromPos = positions.get(node.parentId);
            const toPos = positions.get(node.id);
            if (fromPos && toPos) {
                connections.push({
                    id: "".concat(node.parentId, "-").concat(node.id),
                    from: node.parentId,
                    to: node.id
                });
            }
        }
    });
    return connections;
}
function calculateCanvasDimensions(positions) {
    let isHorizontal = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    const nodeHeight = isHorizontal ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"];
    const nodeWidth = isHorizontal ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    positions.forEach((pos)=>{
        minX = Math.min(minX, pos.x);
        maxX = Math.max(maxX, pos.x + nodeWidth);
        minY = Math.min(minY, pos.y);
        maxY = Math.max(maxY, pos.y + nodeHeight);
    });
    // Ensure minimum dimensions and add padding on both sides
    const width = Math.max(maxX - minX + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CANVAS_PADDING"] * 2, 2000);
    const height = Math.max(maxY - minY + __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CANVAS_PADDING"] * 2, 1000);
    return {
        canvasWidth: width,
        canvasHeight: height
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartDrag.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOrgChartDrag",
    ()=>useOrgChartDrag
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/utils/hierarchy-utils.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function useOrgChartDrag(data, setData, zoom, setIsScrollEnabled) {
    let isHorizontalLayout = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : false;
    _s();
    const [draggingNodeId, setDraggingNodeId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dragOverNodeId, setDragOverNodeId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dragOverPosition, setDragOverPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("center");
    const [releasedNodeId, setReleasedNodeId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [debugLog, setDebugLog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const lastValidDropTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Calculate drop position from mouse coordinates
    const calculateDropPosition = (e)=>{
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const width = rect.width;
        const height = rect.height;
        // Use a 25% threshold for edges to make center region larger
        const edgeThreshold = 0.25;
        // Check vertical position first (above/below)
        if (y < height * edgeThreshold) {
            return "top";
        } else if (y > height * (1 - edgeThreshold)) {
            return "bottom";
        } else if (x < width * edgeThreshold) {
            return "left";
        } else if (x > width * (1 - edgeThreshold)) {
            return "right";
        } else {
            return "center";
        }
    };
    const handleDragStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartDrag.useCallback[handleDragStart]": (e, nodeId)=>{
            e.stopPropagation();
            setDraggingNodeId(nodeId);
            // Find node for debug display
            const sourceNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodeInHierarchy"])(data.hierarchy, nodeId);
            // Create a custom drag image that respects the zoom level
            const target = e.currentTarget;
            // Clone the element
            const dragImage = target.cloneNode(false);
            // Use correct width and height based on layout mode
            const nodeWidth = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
            const nodeHeight = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"];
            // Set dimensions - scale the container size
            dragImage.style.width = "".concat(nodeWidth * zoom, "px");
            dragImage.style.height = "".concat(nodeHeight * zoom, "px");
            dragImage.style.position = "fixed";
            dragImage.style.left = "-9999px";
            dragImage.style.top = "-9999px";
            dragImage.style.opacity = "0.125";
            dragImage.style.pointerEvents = "none";
            dragImage.style.zIndex = "999999";
            // Append to body temporarily
            document.body.appendChild(dragImage);
            // Force reflow to ensure element is rendered
            void dragImage.offsetHeight;
            // Set the drag image - offset needs to account for scale
            const offsetX = nodeWidth * zoom / 2;
            const offsetY = nodeHeight * zoom / 2;
            e.dataTransfer.setDragImage(dragImage, offsetX, offsetY);
            // Clean up after drag starts
            setTimeout({
                "useOrgChartDrag.useCallback[handleDragStart]": ()=>{
                    if (document.body.contains(dragImage)) {
                        document.body.removeChild(dragImage);
                    }
                }
            }["useOrgChartDrag.useCallback[handleDragStart]"], 0);
            // Add debug log entry for drag start
            setDebugLog({
                "useOrgChartDrag.useCallback[handleDragStart]": (prevLog)=>[
                        {
                            timestamp: new Date().toLocaleTimeString(),
                            type: "drag-start",
                            sourceNode: sourceNode ? "".concat(sourceNode.name, " (").concat(nodeId, ")") : nodeId
                        },
                        ...prevLog.slice(0, 49)
                    ]
            }["useOrgChartDrag.useCallback[handleDragStart]"]);
            // Prevent scrolling during drag
            setIsScrollEnabled(false);
        }
    }["useOrgChartDrag.useCallback[handleDragStart]"], [
        data.hierarchy,
        zoom,
        setIsScrollEnabled,
        isHorizontalLayout
    ]);
    const handleDragEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartDrag.useCallback[handleDragEnd]": ()=>{
            setDraggingNodeId(null);
            setDragOverNodeId(null);
            lastValidDropTarget.current = null;
            setIsScrollEnabled(true);
        }
    }["useOrgChartDrag.useCallback[handleDragEnd]"], [
        setIsScrollEnabled
    ]);
    const handleDragOver = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartDrag.useCallback[handleDragOver]": (e, nodeId)=>{
            if (!draggingNodeId || draggingNodeId === nodeId) return;
            e.preventDefault();
            e.stopPropagation();
            // Calculate drop position
            const position = calculateDropPosition(e);
            setDragOverPosition(position);
            // Store the last valid drop target
            lastValidDropTarget.current = {
                nodeId,
                position
            };
            // Only log snap if it's a different node or different position
            if (dragOverNodeId !== nodeId || dragOverPosition !== position) {
                const sourceNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodeInHierarchy"])(data.hierarchy, draggingNodeId);
                const destNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodeInHierarchy"])(data.hierarchy, nodeId);
                // Add debug log entry for snap
                setDebugLog({
                    "useOrgChartDrag.useCallback[handleDragOver]": (prevLog)=>[
                            {
                                timestamp: new Date().toLocaleTimeString(),
                                type: "snap",
                                sourceNode: sourceNode ? "".concat(sourceNode.name, " (").concat(draggingNodeId, ")") : draggingNodeId,
                                destinationNode: destNode ? "".concat(destNode.name, " (").concat(nodeId, ")") : nodeId,
                                position
                            },
                            ...prevLog.slice(0, 49)
                        ]
                }["useOrgChartDrag.useCallback[handleDragOver]"]);
            }
            setDragOverNodeId(nodeId);
        }
    }["useOrgChartDrag.useCallback[handleDragOver]"], [
        draggingNodeId,
        dragOverNodeId,
        dragOverPosition,
        data.hierarchy
    ]);
    const handleDrop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartDrag.useCallback[handleDrop]": (e, targetNodeId)=>{
            var _lastValidDropTarget_current, _lastValidDropTarget_current1;
            // If no targetNodeId provided, use the last valid drop target
            const actualTargetId = targetNodeId || ((_lastValidDropTarget_current = lastValidDropTarget.current) === null || _lastValidDropTarget_current === void 0 ? void 0 : _lastValidDropTarget_current.nodeId);
            const dropPosition = targetNodeId ? calculateDropPosition(e) : ((_lastValidDropTarget_current1 = lastValidDropTarget.current) === null || _lastValidDropTarget_current1 === void 0 ? void 0 : _lastValidDropTarget_current1.position) || "center";
            // Validate drop conditions
            if (!draggingNodeId || !actualTargetId || draggingNodeId === actualTargetId) {
                handleDragEnd();
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            const insertPosition = ({
                "useOrgChartDrag.useCallback[handleDrop].insertPosition": ()=>{
                    if (dropPosition === "center") {
                        return "child";
                    }
                    if (isHorizontalLayout) {
                        // Horizontal layout: parent on left, children on right
                        // Right = child (children go to the right)
                        // Left = before (sibling before, to the left)
                        // Top = before (sibling before, above)
                        // Bottom = before (sibling before, below/right)
                        if (dropPosition === "right") {
                            return "child";
                        } else if (dropPosition === "left" || dropPosition === "top" || dropPosition === "bottom") {
                            return "before";
                        } else {
                            return "after";
                        }
                    } else {
                        // Vertical layout: parent on top, children below
                        // Bottom = child (children go below)
                        // Top = before (sibling before, above)
                        // Left = before (sibling before, to the left)
                        // Right = before (sibling before, to the right)
                        if (dropPosition === "bottom") {
                            return "child";
                        } else if (dropPosition === "top" || dropPosition === "left" || dropPosition === "right") {
                            return "before";
                        } else {
                            return "after";
                        }
                    }
                }
            })["useOrgChartDrag.useCallback[handleDrop].insertPosition"]();
            // Store IDs before clearing state
            const currentDraggingId = draggingNodeId;
            const currentTargetId = actualTargetId;
            // Deep clone the entire structure
            const newHierarchy = JSON.parse(JSON.stringify(data.hierarchy));
            // Find paths to both items
            const draggedPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodePath"])(newHierarchy, currentDraggingId);
            const targetPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodePath"])(newHierarchy, currentTargetId);
            if (!draggedPath || !targetPath) {
                console.error("Could not find dragged or target node");
                handleDragEnd();
                return;
            }
            // Prevent dropping on descendants
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isDescendant"])(newHierarchy, currentDraggingId, currentTargetId)) {
                handleDragEnd();
                return;
            }
            // Get the dragged item (deep clone)
            const draggedPathLast = draggedPath[draggedPath.length - 1];
            const draggedItem = JSON.parse(JSON.stringify(draggedPathLast.array[draggedPathLast.index]));
            // Ensure children array exists
            if (!draggedItem.children) {
                draggedItem.children = [];
            }
            // Get source and target arrays and indices
            const sourceArray = draggedPathLast.array;
            const targetPathLast = targetPath[targetPath.length - 1];
            const targetArray = targetPathLast.array;
            const draggedIndex = draggedPathLast.index;
            let targetIndex = targetPathLast.index;
            // Check if moving within the same array
            const sameArray = sourceArray === targetArray;
            if (insertPosition === "child") {
                // Add as child of target node
                sourceArray.splice(draggedIndex, 1);
                // Ensure target has children array
                if (!targetArray[targetIndex].children) {
                    targetArray[targetIndex].children = [];
                }
                // Add to target's children
                targetArray[targetIndex].children.push(draggedItem);
            } else {
                // Add as sibling (before or after)
                if (sameArray) {
                    if (insertPosition === "after") {
                        if (draggedIndex < targetIndex) {
                            sourceArray.splice(draggedIndex, 1);
                            targetArray.splice(targetIndex, 0, draggedItem);
                        } else if (draggedIndex > targetIndex) {
                            sourceArray.splice(draggedIndex, 1);
                            targetArray.splice(targetIndex + 1, 0, draggedItem);
                        } else {
                            targetArray.splice(targetIndex + 1, 0, draggedItem);
                            sourceArray.splice(draggedIndex, 1);
                        }
                    } else {
                        // "before"
                        if (draggedIndex < targetIndex) {
                            sourceArray.splice(draggedIndex, 1);
                            targetArray.splice(targetIndex - 1, 0, draggedItem);
                        } else if (draggedIndex > targetIndex) {
                            sourceArray.splice(draggedIndex, 1);
                            targetArray.splice(targetIndex, 0, draggedItem);
                        } else {
                            targetArray.splice(targetIndex, 0, draggedItem);
                            sourceArray.splice(draggedIndex, 1);
                        }
                    }
                } else {
                    // Different arrays
                    sourceArray.splice(draggedIndex, 1);
                    if (insertPosition === "after") {
                        targetIndex += 1;
                    }
                    targetArray.splice(targetIndex, 0, draggedItem);
                }
            }
            // Create a completely new array structure
            const updatedHierarchy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["createNewArrayStructure"])(newHierarchy);
            // Find node names for debug display
            const sourceNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodeInHierarchy"])(data.hierarchy, currentDraggingId);
            const destNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["findNodeInHierarchy"])(data.hierarchy, currentTargetId);
            // Add debug log entry for release
            setDebugLog({
                "useOrgChartDrag.useCallback[handleDrop]": (prevLog)=>[
                        {
                            timestamp: new Date().toLocaleTimeString(),
                            type: "release",
                            sourceNode: sourceNode ? "".concat(sourceNode.name, " (").concat(currentDraggingId, ")") : "".concat(currentDraggingId),
                            destinationNode: destNode ? "".concat(destNode.name, " (").concat(currentTargetId, ")") : "".concat(currentTargetId),
                            position: dropPosition
                        },
                        ...prevLog.slice(0, 49)
                    ]
            }["useOrgChartDrag.useCallback[handleDrop]"]);
            // Set released node for visual feedback
            setReleasedNodeId(currentTargetId);
            // Clear drag state first
            handleDragEnd();
            // Clear released indicator after a short delay
            setTimeout({
                "useOrgChartDrag.useCallback[handleDrop]": ()=>{
                    setReleasedNodeId(null);
                }
            }["useOrgChartDrag.useCallback[handleDrop]"], 2000);
            // Update state with new hierarchy
            setData({
                "useOrgChartDrag.useCallback[handleDrop]": (prevData)=>({
                        organizationName: prevData.organizationName,
                        description: prevData.description,
                        hierarchy: updatedHierarchy
                    })
            }["useOrgChartDrag.useCallback[handleDrop]"]);
        }
    }["useOrgChartDrag.useCallback[handleDrop]"], [
        draggingNodeId,
        data.hierarchy,
        handleDragEnd,
        setData,
        isHorizontalLayout
    ]);
    return {
        draggingNodeId,
        dragOverNodeId,
        dragOverPosition,
        releasedNodeId,
        debugLog,
        lastValidDropTarget,
        handleDragStart,
        handleDragEnd,
        handleDragOver,
        handleDrop,
        setDebugLog
    };
}
_s(useOrgChartDrag, "gYe3J0nGkV3Z76RKTOI+Q2ZQClY=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartEdit.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOrgChartEdit",
    ()=>useOrgChartEdit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function useOrgChartEdit(data, setData) {
    _s();
    const [editingNode, setEditingNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editValue, setEditValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const handleStartEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartEdit.useCallback[handleStartEdit]": (nodeId, field, currentValue)=>{
            setEditingNode({
                nodeId,
                field
            });
            setEditValue(currentValue);
        }
    }["useOrgChartEdit.useCallback[handleStartEdit]"], []);
    const handleSaveEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartEdit.useCallback[handleSaveEdit]": ()=>{
            if (!editingNode || !editValue.trim()) {
                setEditingNode(null);
                return;
            }
            const { nodeId, field } = editingNode;
            // Deep clone the hierarchy
            const newHierarchy = JSON.parse(JSON.stringify(data.hierarchy));
            // Find and update the node
            const updateNodeInHierarchy = {
                "useOrgChartEdit.useCallback[handleSaveEdit].updateNodeInHierarchy": (nodes)=>{
                    for (const node of nodes){
                        if (node.id === nodeId) {
                            if (field === "role") {
                                node.role = editValue.trim();
                            } else {
                                node.name = editValue.trim();
                            }
                            return true;
                        }
                        if (node.children && updateNodeInHierarchy(node.children)) {
                            return true;
                        }
                    }
                    return false;
                }
            }["useOrgChartEdit.useCallback[handleSaveEdit].updateNodeInHierarchy"];
            updateNodeInHierarchy(newHierarchy);
            // Update state
            setData({
                "useOrgChartEdit.useCallback[handleSaveEdit]": (prevData)=>({
                        ...prevData,
                        hierarchy: newHierarchy
                    })
            }["useOrgChartEdit.useCallback[handleSaveEdit]"]);
            // Clear editing state
            setEditingNode(null);
            setEditValue("");
        }
    }["useOrgChartEdit.useCallback[handleSaveEdit]"], [
        editingNode,
        editValue,
        data.hierarchy,
        setData
    ]);
    const handleCancelEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartEdit.useCallback[handleCancelEdit]": ()=>{
            setEditingNode(null);
            setEditValue("");
        }
    }["useOrgChartEdit.useCallback[handleCancelEdit]"], []);
    return {
        editingNode,
        editValue,
        setEditValue,
        handleStartEdit,
        handleSaveEdit,
        handleCancelEdit
    };
}
_s(useOrgChartEdit, "Wmn5ppk6E7hrfrzSsxWnBM6LvhI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartJson.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOrgChartJson",
    ()=>useOrgChartJson
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useOrgChartJson(data, setData) {
    _s();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const [showJsonEditor, setShowJsonEditor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [jsonEditorValue, setJsonEditorValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const handlePasteJSON = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[handlePasteJSON]": async ()=>{
            try {
                const text = await navigator.clipboard.readText();
                const parsedData = JSON.parse(text);
                if (!parsedData.hierarchy || !Array.isArray(parsedData.hierarchy)) {
                    toast({
                        title: "Invalid JSON",
                        description: "Invalid JSON format. Must contain a 'hierarchy' array.",
                        variant: "destructive"
                    });
                    return;
                }
                setData({
                    organizationName: parsedData.organizationName || "Organization",
                    description: parsedData.description || "Organizational hierarchy",
                    hierarchy: parsedData.hierarchy
                });
                toast({
                    title: "Success",
                    description: "Chart updated successfully!"
                });
            } catch (error) {
                console.error("Error parsing JSON:", error);
                toast({
                    title: "Error",
                    description: "Failed to parse JSON. Please check the format and try again.",
                    variant: "destructive"
                });
            }
        }
    }["useOrgChartJson.useCallback[handlePasteJSON]"], [
        setData,
        toast
    ]);
    const handleOpenJsonEditor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[handleOpenJsonEditor]": ()=>{
            setJsonEditorValue(JSON.stringify(data, null, 2));
            setShowJsonEditor(true);
        }
    }["useOrgChartJson.useCallback[handleOpenJsonEditor]"], [
        data
    ]);
    const handleSaveJsonEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[handleSaveJsonEdit]": ()=>{
            try {
                const parsedData = JSON.parse(jsonEditorValue);
                if (!parsedData.hierarchy || !Array.isArray(parsedData.hierarchy)) {
                    toast({
                        title: "Invalid JSON",
                        description: "Invalid JSON format. Must contain a 'hierarchy' array.",
                        variant: "destructive"
                    });
                    return;
                }
                setData({
                    organizationName: parsedData.organizationName || "Organization",
                    description: parsedData.description || "Organizational hierarchy",
                    hierarchy: parsedData.hierarchy
                });
                setShowJsonEditor(false);
                toast({
                    title: "Success",
                    description: "Chart updated successfully!"
                });
            } catch (error) {
                console.error("Error parsing JSON:", error);
                toast({
                    title: "Error",
                    description: "Failed to parse JSON. Please check the format and try again.",
                    variant: "destructive"
                });
            }
        }
    }["useOrgChartJson.useCallback[handleSaveJsonEdit]"], [
        jsonEditorValue,
        setData,
        toast
    ]);
    const handleCancelJsonEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[handleCancelJsonEdit]": ()=>{
            setShowJsonEditor(false);
            setJsonEditorValue("");
        }
    }["useOrgChartJson.useCallback[handleCancelJsonEdit]"], []);
    const copyJSON = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[copyJSON]": ()=>{
            navigator.clipboard.writeText(JSON.stringify(data, null, 2));
            toast({
                title: "Copied",
                description: "JSON copied to clipboard!"
            });
        }
    }["useOrgChartJson.useCallback[copyJSON]"], [
        data,
        toast
    ]);
    const downloadJSON = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOrgChartJson.useCallback[downloadJSON]": ()=>{
            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([
                dataStr
            ], {
                type: "application/json"
            });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "org-chart-config.json";
            link.click();
            URL.revokeObjectURL(url);
        }
    }["useOrgChartJson.useCallback[downloadJSON]"], [
        data
    ]);
    return {
        showJsonEditor,
        jsonEditorValue,
        setJsonEditorValue,
        handlePasteJSON,
        handleOpenJsonEditor,
        handleSaveJsonEdit,
        handleCancelJsonEdit,
        copyJSON,
        downloadJSON
    };
}
_s(useOrgChartJson, "DSXc7AHDJgZgkDu7e0ZEINBppjk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/utils/color-utils.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNodeColor",
    ()=>getNodeColor,
    "hashToIndex",
    ()=>hashToIndex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)");
;
function hashToIndex(key, modulo) {
    let hash = 0;
    for(let i = 0; i < key.length; i++){
        hash = (hash << 5) - hash + key.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash) % modulo;
}
function getNodeColor(nodeId) {
    const index = hashToIndex(nodeId, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["nodeColors"].length);
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["nodeColors"][index];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OrgChartNode",
    ()=>OrgChartNode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$color$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/utils/color-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)");
;
;
;
const OrgChartNode = (param)=>{
    let { node, position, isDragging, isDragOver, isReleased, dragOverPosition, draggingNodeId, editingNode, editValue, setEditValue, onDragStart, onDragEnd, onDragOver, onDrop, onStartEdit, onSaveEdit, onCancelEdit, isHorizontalLayout } = param;
    const nodeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$color$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getNodeColor"])(node.id);
    const { x, y } = position;
    // Select constants based on layout mode
    const nodeWidth = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
    const nodeHeight = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"];
    const titleFontSize = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["FONT_SIZE_TITLE_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["FONT_SIZE_TITLE_VERTICAL"];
    const nameFontSize = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["FONT_SIZE_NAME_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["FONT_SIZE_NAME_VERTICAL"];
    const canDropAsChild = isDragOver && dragOverPosition === "center";
    const canDropAsSibling = isDragOver && (dragOverPosition === "top" || dragOverPosition === "bottom" || dragOverPosition === "left" || dragOverPosition === "right");
    // Determine side strip color
    let sideStripColor = "";
    if (isDragging) {
        sideStripColor = "bg-blue-500";
    } else if (isDragOver) {
        sideStripColor = "bg-gray-400";
    } else if (isReleased) {
        sideStripColor = "bg-green-500";
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            isDragOver && dragOverPosition === "top" && draggingNodeId !== node.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    left: "".concat(x, "px"),
                    top: "".concat(y - 10, "px"),
                    width: "".concat(nodeWidth, "px"),
                    height: "4px",
                    backgroundColor: "#3b82f6",
                    borderRadius: "2px",
                    zIndex: 1000,
                    pointerEvents: "none"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                lineNumber: 104,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            isDragOver && dragOverPosition === "left" && draggingNodeId !== node.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    left: "".concat(x - 10, "px"),
                    top: "".concat(y, "px"),
                    width: "4px",
                    height: "".concat(nodeHeight, "px"),
                    backgroundColor: "#3b82f6",
                    borderRadius: "2px",
                    zIndex: 1000,
                    pointerEvents: "none"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                lineNumber: 122,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            isDragOver && dragOverPosition === "right" && draggingNodeId !== node.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    left: "".concat(x + nodeWidth + 6, "px"),
                    top: "".concat(y, "px"),
                    width: "4px",
                    height: "".concat(nodeHeight, "px"),
                    backgroundColor: "#3b82f6",
                    borderRadius: "2px",
                    zIndex: 1000,
                    pointerEvents: "none"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                lineNumber: 140,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                draggable: (editingNode === null || editingNode === void 0 ? void 0 : editingNode.nodeId) !== node.id,
                onDragStart: (e)=>{
                    e.stopPropagation();
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", node.id);
                    onDragStart(e, node.id);
                },
                onDragEnd: (e)=>{
                    e.stopPropagation();
                    onDragEnd();
                },
                onDragOver: (e)=>onDragOver(e, node.id),
                onDrop: (e)=>{
                    if (draggingNodeId && draggingNodeId !== node.id) {
                        onDrop(e, node.id);
                    }
                },
                onMouseDown: (e)=>{
                    e.stopPropagation();
                },
                style: {
                    position: "absolute",
                    left: "".concat(x, "px"),
                    top: "".concat(y, "px"),
                    width: "".concat(nodeWidth, "px"),
                    height: "".concat(nodeHeight, "px"),
                    opacity: isDragging ? 0.5 : 1,
                    cursor: (editingNode === null || editingNode === void 0 ? void 0 : editingNode.nodeId) === node.id ? "text" : isDragging ? "grabbing" : "grab",
                    zIndex: isDragging ? 1000 : "auto"
                },
                className: "rounded-lg shadow-xl border-2 overflow-hidden transition-all relative flex ".concat(isHorizontalLayout ? "flex-row" : "flex-col", " ").concat(canDropAsChild ? "border-blue-500 ring-4 ring-blue-300" : canDropAsSibling ? "border-blue-400" : isDragOver ? "border-blue-300" : "border-gray-300 hover:border-blue-400"),
                children: [
                    sideStripColor && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-0 top-0 bottom-0 w-1 ".concat(sideStripColor, " z-10")
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                        lineNumber: 206,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gradient-to-r ".concat(nodeColor.header, " text-white p-2 flex items-center justify-center font-bold flex-shrink-0 ").concat(isHorizontalLayout ? "border-r-2 border-white/20" : "border-b-2 border-white/20"),
                        style: {
                            ...isHorizontalLayout ? {
                                width: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TITLE_WIDTH_HORIZONTAL"], "px")
                            } : {
                                height: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TITLE_HEIGHT_VERTICAL"], "px")
                            },
                            fontSize: "".concat(titleFontSize, "px")
                        },
                        onDoubleClick: (e)=>{
                            e.stopPropagation();
                            onStartEdit(node.id, "role", node.role);
                        },
                        children: (editingNode === null || editingNode === void 0 ? void 0 : editingNode.nodeId) === node.id && (editingNode === null || editingNode === void 0 ? void 0 : editingNode.field) === "role" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: editValue,
                            onChange: (e)=>setEditValue(e.target.value),
                            onBlur: onSaveEdit,
                            onKeyDown: (e)=>{
                                if (e.key === "Enter") {
                                    onSaveEdit();
                                } else if (e.key === "Escape") {
                                    onCancelEdit();
                                }
                                e.stopPropagation();
                            },
                            onClick: (e)=>e.stopPropagation(),
                            onMouseDown: (e)=>e.stopPropagation(),
                            autoFocus: true,
                            className: "w-full bg-white text-gray-900 px-1 py-0 text-center font-bold rounded border-2 border-blue-500 focus:outline-none",
                            style: {
                                fontSize: "".concat(titleFontSize, "px")
                            }
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                            lineNumber: 230,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "truncate block text-center w-full",
                            children: node.role
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                            lineNumber: 250,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "".concat(nodeColor.body, " flex-1 flex items-center justify-center text-center font-medium text-gray-800 px-3 ").concat(isHorizontalLayout ? "" : "min-h-0"),
                        style: {
                            ...isHorizontalLayout ? {
                                width: "".concat(nodeWidth - __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TITLE_WIDTH_HORIZONTAL"], "px")
                            } : {},
                            fontSize: "".concat(nameFontSize, "px")
                        },
                        onDoubleClick: (e)=>{
                            e.stopPropagation();
                            onStartEdit(node.id, "name", node.name);
                        },
                        children: (editingNode === null || editingNode === void 0 ? void 0 : editingNode.nodeId) === node.id && (editingNode === null || editingNode === void 0 ? void 0 : editingNode.field) === "name" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: editValue,
                            onChange: (e)=>setEditValue(e.target.value),
                            onBlur: onSaveEdit,
                            onKeyDown: (e)=>{
                                if (e.key === "Enter") {
                                    onSaveEdit();
                                } else if (e.key === "Escape") {
                                    onCancelEdit();
                                }
                                e.stopPropagation();
                            },
                            onClick: (e)=>e.stopPropagation(),
                            onMouseDown: (e)=>e.stopPropagation(),
                            autoFocus: true,
                            className: "w-full bg-white text-gray-900 px-1 py-0 text-center font-medium rounded border-2 border-blue-500 focus:outline-none",
                            style: {
                                fontSize: "".concat(nameFontSize, "px")
                            }
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                            lineNumber: 273,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "truncate block w-full",
                            children: node.name
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                            lineNumber: 293,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                        lineNumber: 257,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isDragOver && dragOverPosition === "bottom" && draggingNodeId !== node.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    left: "".concat(x, "px"),
                    top: "".concat(y + nodeHeight + 6, "px"),
                    width: "".concat(nodeWidth, "px"),
                    height: "4px",
                    backgroundColor: "#3b82f6",
                    borderRadius: "2px",
                    zIndex: 1000,
                    pointerEvents: "none"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
                lineNumber: 302,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, node.id, true, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = OrgChartNode;
var _c;
__turbopack_context__.k.register(_c, "OrgChartNode");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/ConnectionsLayer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConnectionsLayer",
    ()=>ConnectionsLayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/constants.ts [client] (ecmascript)");
;
;
const ConnectionsLayer = (param)=>{
    let { connections, positions, canvasWidth, canvasHeight, isHorizontalLayout } = param;
    const nodeHeight = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_HEIGHT_VERTICAL"];
    const nodeWidth = isHorizontalLayout ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_HORIZONTAL"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NODE_WIDTH_VERTICAL"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "absolute top-0 left-0 pointer-events-none",
        width: canvasWidth,
        height: canvasHeight,
        style: {
            overflow: "visible"
        },
        children: connections.map((conn)=>{
            const fromPos = positions.get(conn.from);
            const toPos = positions.get(conn.to);
            if (!fromPos || !toPos) return null;
            if (isHorizontalLayout) {
                // Horizontal layout: parent on left, children on right
                // Calculate connection points
                const fromX = fromPos.x + nodeWidth;
                const fromY = fromPos.y + nodeHeight / 2;
                const toX = toPos.x;
                const toY = toPos.y + nodeHeight / 2;
                // Create vertical-horizontal path (right-angle)
                const midX = fromX + (toX - fromX) / 2;
                const d = "M ".concat(fromX, ",").concat(fromY, " L ").concat(midX, ",").concat(fromY, " L ").concat(midX, ",").concat(toY, " L ").concat(toX, ",").concat(toY);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: d,
                    fill: "none",
                    stroke: "#6b7280",
                    strokeWidth: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CONNECTION_STROKE_WIDTH"]
                }, conn.id, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/ConnectionsLayer.tsx",
                    lineNumber: 58,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0));
            } else {
                // Vertical layout: parent on top, children below
                // Calculate connection points
                const fromX = fromPos.x + nodeWidth / 2;
                const fromY = fromPos.y + nodeHeight;
                const toX = toPos.x + nodeWidth / 2;
                const toY = toPos.y;
                // Create horizontal-vertical path (right-angle)
                const midY = fromY + (toY - fromY) / 2;
                const d = "M ".concat(fromX, ",").concat(fromY, " L ").concat(fromX, ",").concat(midY, " L ").concat(toX, ",").concat(midY, " L ").concat(toX, ",").concat(toY);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: d,
                    fill: "none",
                    stroke: "#6b7280",
                    strokeWidth: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$constants$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CONNECTION_STROKE_WIDTH"]
                }, conn.id, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/ConnectionsLayer.tsx",
                    lineNumber: 79,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0));
            }
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/ConnectionsLayer.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ConnectionsLayer;
var _c;
__turbopack_context__.k.register(_c, "ConnectionsLayer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toolbar",
    ()=>Toolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/zoom-in.js [client] (ecmascript) <export default as ZoomIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomOut$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/zoom-out.js [client] (ecmascript) <export default as ZoomOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/download.js [client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/copy.js [client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$paste$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardPaste$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clipboard-paste.js [client] (ecmascript) <export default as ClipboardPaste>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileEdit$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-pen.js [client] (ecmascript) <export default as FileEdit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/panel-left.js [client] (ecmascript) <export default as PanelLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$close$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftClose$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/panel-left-close.js [client] (ecmascript) <export default as PanelLeftClose>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/panel-right.js [client] (ecmascript) <export default as PanelRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$right$2d$close$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelRightClose$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/panel-right-close.js [client] (ecmascript) <export default as PanelRightClose>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-right.js [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-down.js [client] (ecmascript) <export default as ArrowDown>");
;
;
const Toolbar = (param)=>{
    let { zoom, onZoomIn, onZoomOut, onCopyJSON, onPasteJSON, onEditJSON, onDownloadJSON, onRefresh, showSidebar, onToggleSidebar, showJsonPanel, onToggleJsonPanel, showDebugPanel, onToggleDebugPanel, isHorizontalLayout, onToggleLayout } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-gray-800 border-b border-gray-700 p-3 flex gap-3 items-center flex-shrink-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onRefresh,
                className: "flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors",
                title: "Refresh view",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    " Refresh"
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 items-center ml-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onZoomOut,
                        className: "p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors",
                        title: "Zoom out",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomOut$3e$__["ZoomOut"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-400 text-sm w-12 text-center",
                        children: [
                            Math.round(zoom * 100),
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onZoomIn,
                        className: "p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors",
                        title: "Zoom in",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__["ZoomIn"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-gray-600 mx-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onCopyJSON,
                        className: "flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " Copy"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onPasteJSON,
                        className: "flex items-center gap-2 px-3 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded text-sm transition-colors",
                        title: "Paste JSON from clipboard",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$paste$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardPaste$3e$__["ClipboardPaste"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " Paste"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onEditJSON,
                        className: "flex items-center gap-2 px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded text-sm transition-colors",
                        title: "Edit JSON",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileEdit$3e$__["FileEdit"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 101,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " Edit"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onDownloadJSON,
                        className: "flex items-center gap-2 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " Download"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-gray-600 mx-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onToggleLayout,
                        className: "flex items-center gap-2 px-3 py-2 rounded text-sm transition-colors ".concat(isHorizontalLayout ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "bg-gray-700 hover:bg-gray-600 text-gray-300"),
                        title: isHorizontalLayout ? "Switch to vertical layout" : "Switch to horizontal layout",
                        children: [
                            isHorizontalLayout ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 119,
                                columnNumber: 33
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                                lineNumber: 119,
                                columnNumber: 59
                            }, ("TURBOPACK compile-time value", void 0)),
                            isHorizontalLayout ? "Vertical" : "Horizontal"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-gray-600 mx-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onToggleSidebar,
                        className: "p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors",
                        title: showSidebar ? "Hide sidebar" : "Show sidebar",
                        children: showSidebar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$close$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftClose$3e$__["PanelLeftClose"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 128,
                            columnNumber: 26
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeft$3e$__["PanelLeft"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 128,
                            columnNumber: 57
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onToggleJsonPanel,
                        className: "p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors",
                        title: showJsonPanel ? "Hide JSON panel" : "Show JSON panel",
                        children: showJsonPanel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$right$2d$close$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelRightClose$3e$__["PanelRightClose"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelRight$3e$__["PanelRight"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onToggleDebugPanel,
                        className: "p-2 rounded transition-colors ".concat(showDebugPanel ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-700 hover:bg-gray-600 text-gray-300"),
                        title: showDebugPanel ? "Hide Debug panel" : "Show Debug panel",
                        children: "🐛"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Toolbar;
var _c;
__turbopack_context__.k.register(_c, "Toolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const Sidebar = (param)=>{
    let { showSidebar, flatNodes, positions } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-gray-900 border-r border-gray-800 flex-shrink-0 overflow-y-auto custom-scrollbar transition-all duration-300 ease-in-out ".concat(showSidebar ? "w-64 opacity-100" : "w-0 opacity-0 overflow-hidden"),
        children: showSidebar && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide",
                    children: "Organization"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                    lineNumber: 23,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: flatNodes.map((node)=>{
                        const pos = positions.get(node.id);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-2 bg-gray-800 rounded text-xs text-gray-400 hover:bg-gray-700 transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-semibold text-white",
                                    children: node.role
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                                    lineNumber: 34,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-gray-400",
                                    children: node.name
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                                    lineNumber: 35,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                pos && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-gray-500 mt-1",
                                    children: [
                                        "Level ",
                                        node.level
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                                    lineNumber: 37,
                                    columnNumber: 21
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, node.id, true, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                            lineNumber: 30,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0));
                    })
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
                    lineNumber: 26,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
            lineNumber: 22,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JsonPanel",
    ()=>JsonPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const JsonPanel = (param)=>{
    let { showJsonPanel, jsonPanelWidth, data, onResizeStart } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            showJsonPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-1 bg-gray-700 hover:bg-blue-600 cursor-col-resize flex-shrink-0 relative group",
                onMouseDown: onResizeStart,
                style: {
                    cursor: "col-resize"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 w-full h-full"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                    lineNumber: 25,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                lineNumber: 20,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-950 border-l border-gray-800 flex flex-col flex-shrink-0 transition-all duration-300 ease-in-out ".concat(showJsonPanel ? "opacity-100" : "w-0 opacity-0 overflow-hidden"),
                style: showJsonPanel ? {
                    width: "".concat(jsonPanelWidth, "px")
                } : {
                    width: "0px"
                },
                children: showJsonPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-900 p-2 border-b border-gray-800 flex items-center justify-between flex-shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-sm font-bold text-white",
                                children: "JSON Configuration"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                                lineNumber: 40,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                            className: "flex-1 bg-gray-900 text-green-400 p-3 overflow-auto text-xs font-mono custom-scrollbar",
                            children: JSON.stringify(data, null, 2)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_c = JsonPanel;
var _c;
__turbopack_context__.k.register(_c, "JsonPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DebugPanel",
    ()=>DebugPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const DebugPanel = (param)=>{
    let { showDebugPanel, debugPanelWidth, debugLog, onClearLog, onResizeStart } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            showDebugPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-1 bg-gray-700 hover:bg-purple-600 cursor-col-resize flex-shrink-0 relative group",
                onMouseDown: onResizeStart,
                style: {
                    cursor: "col-resize"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 w-full h-full"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                    lineNumber: 27,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-950 border-l border-gray-800 flex flex-col flex-shrink-0 transition-all duration-300 ease-in-out ".concat(showDebugPanel ? "opacity-100" : "w-0 opacity-0 overflow-hidden"),
                style: showDebugPanel ? {
                    width: "".concat(debugPanelWidth, "px")
                } : {
                    width: "0px"
                },
                children: showDebugPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-900 p-2 border-b border-gray-800 flex items-center justify-between flex-shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-sm font-bold text-white",
                                    children: "Debug Log"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                    lineNumber: 42,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClearLog,
                                    className: "text-xs px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors",
                                    title: "Clear debug log",
                                    children: "Clear"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                    lineNumber: 43,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                            lineNumber: 41,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 bg-gray-900 text-gray-300 p-3 overflow-auto text-xs font-mono custom-scrollbar",
                            children: debugLog.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-gray-500 italic",
                                children: "No debug entries yet. Drag and drop nodes to see debug info."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                lineNumber: 53,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: debugLog.map((entry, index)=>{
                                    let sideStripColor = "";
                                    let typeLabel = "";
                                    let typeColor = "";
                                    if (entry.type === "drag-start") {
                                        sideStripColor = "bg-blue-500";
                                        typeLabel = "DRAG START";
                                        typeColor = "text-blue-400";
                                    } else if (entry.type === "snap") {
                                        sideStripColor = "bg-gray-400";
                                        typeLabel = "SNAP";
                                        typeColor = "text-gray-400";
                                    } else if (entry.type === "release") {
                                        sideStripColor = "bg-green-500";
                                        typeLabel = "RELEASE";
                                        typeColor = "text-green-400";
                                    }
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border border-gray-700 rounded p-3 bg-gray-800 relative overflow-hidden",
                                        children: [
                                            sideStripColor && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute left-0 top-0 bottom-0 w-1 ".concat(sideStripColor)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                lineNumber: 82,
                                                columnNumber: 27
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "ml-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2 mb-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "".concat(typeColor, " font-bold text-sm"),
                                                            children: [
                                                                "[",
                                                                entry.timestamp,
                                                                "] ",
                                                                typeLabel
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                            lineNumber: 88,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                        lineNumber: 87,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1 mb-3",
                                                        children: [
                                                            entry.sourceNode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-blue-400",
                                                                        children: "Source:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 95,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white",
                                                                        children: entry.sourceNode
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 96,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                lineNumber: 94,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            entry.destinationNode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-green-400",
                                                                        children: "Destination:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 101,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white",
                                                                        children: entry.destinationNode
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 102,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                lineNumber: 100,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            entry.position && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-yellow-400",
                                                                        children: "Position:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 109,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white font-bold",
                                                                        children: entry.position
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                        lineNumber: 110,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                                lineNumber: 108,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                        lineNumber: 92,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                                lineNumber: 86,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, index, true, {
                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                        lineNumber: 77,
                                        columnNumber: 23
                                    }, ("TURBOPACK compile-time value", void 0));
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                                lineNumber: 57,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                            lineNumber: 51,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_c = DebugPanel;
var _c;
__turbopack_context__.k.register(_c, "DebugPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JsonEditorModal",
    ()=>JsonEditorModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const JsonEditorModal = (param)=>{
    let { showJsonEditor, jsonEditorValue, onValueChange, onSave, onCancel } = param;
    if (!showJsonEditor) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[10000]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-900 rounded-lg shadow-2xl border border-gray-700 w-[90%] h-[90%] max-w-6xl max-h-[90vh] flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-800 p-4 border-b border-gray-700 flex items-center justify-between rounded-t-lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-bold text-white",
                            children: "Edit JSON"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onCancel,
                            className: "text-gray-400 hover:text-white transition-colors",
                            title: "Close",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 p-4 overflow-auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        value: jsonEditorValue,
                        onChange: (e)=>onValueChange(e.target.value),
                        className: "w-full h-full bg-gray-950 text-green-400 p-4 font-mono text-sm rounded border border-gray-700 focus:outline-none focus:border-blue-500 resize-none",
                        spellCheck: false
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-800 p-4 border-t border-gray-700 flex gap-3 justify-end rounded-b-lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onCancel,
                            className: "px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm transition-colors",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onSave,
                            className: "px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors",
                            children: "Save Changes"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = JsonEditorModal;
var _c;
__turbopack_context__.k.register(_c, "JsonEditorModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$org$2d$chart$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/org-chart-data.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/utils/hierarchy-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$layout$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/utils/layout-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartDrag$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartDrag.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartEdit$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartEdit.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartJson$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/hooks/useOrgChartJson.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$OrgChartNode$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/OrgChartNode.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$ConnectionsLayer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/ConnectionsLayer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$Toolbar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/Toolbar.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$Sidebar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/Sidebar.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$JsonPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/JsonPanel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$DebugPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/DebugPanel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$JsonEditorModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/components/JsonEditorModal.tsx [client] (ecmascript)");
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
;
;
;
;
;
;
function OrgChartView() {
    _s();
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$org$2d$chart$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialOrgData"]);
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [isPanning, setIsPanning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [panStart, setPanStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showSidebar, setShowSidebar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showJsonPanel, setShowJsonPanel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [jsonPanelWidth, setJsonPanelWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(400);
    const [showDebugPanel, setShowDebugPanel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [debugPanelWidth, setDebugPanelWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(400);
    const [refreshTrigger, setRefreshTrigger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isScrollEnabled, setIsScrollEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isHorizontalLayout, setIsHorizontalLayout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const scrollContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const transformWrapperRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Custom hooks
    const dragState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartDrag$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartDrag"])(data, setData, zoom, setIsScrollEnabled, isHorizontalLayout);
    const editState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartEdit$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartEdit"])(data, setData);
    const jsonState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartJson$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartJson"])(data, setData);
    // Flatten hierarchical structure for rendering
    const flatNodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OrgChartView.useMemo[flatNodes]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$hierarchy$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["flattenHierarchy"])(data.hierarchy)
    }["OrgChartView.useMemo[flatNodes]"], [
        data.hierarchy
    ]);
    const positions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OrgChartView.useMemo[positions]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$layout$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["calculatePositions"])(flatNodes, isHorizontalLayout)
    }["OrgChartView.useMemo[positions]"], [
        flatNodes,
        isHorizontalLayout
    ]);
    const connections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OrgChartView.useMemo[connections]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$layout$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildConnections"])(flatNodes, positions)
    }["OrgChartView.useMemo[connections]"], [
        flatNodes,
        positions
    ]);
    // Calculate canvas dimensions
    const { canvasWidth, canvasHeight } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OrgChartView.useMemo": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$utils$2f$layout$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["calculateCanvasDimensions"])(positions, isHorizontalLayout)
    }["OrgChartView.useMemo"], [
        positions,
        isHorizontalLayout
    ]);
    const handleCanvasMouseDown = (e)=>{
        // Don't start panning if dragging a node
        if (e.button !== 0 || dragState.draggingNodeId) return;
        e.preventDefault();
        const scrollContainer = scrollContainerRef.current;
        if (scrollContainer) {
            setIsPanning(true);
            setPanStart({
                x: e.clientX,
                y: e.clientY,
                scrollLeft: scrollContainer.scrollLeft,
                scrollTop: scrollContainer.scrollTop
            });
        }
    };
    const handleMouseMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OrgChartView.useCallback[handleMouseMove]": (e)=>{
            // Don't pan if dragging a node
            if (!scrollContainerRef.current || !isPanning || !panStart || dragState.draggingNodeId) return;
            e.preventDefault();
            const scrollContainer = scrollContainerRef.current;
            const deltaX = panStart.x - e.clientX;
            const deltaY = panStart.y - e.clientY;
            scrollContainer.scrollLeft = panStart.scrollLeft + deltaX;
            scrollContainer.scrollTop = panStart.scrollTop + deltaY;
        }
    }["OrgChartView.useCallback[handleMouseMove]"], [
        isPanning,
        panStart,
        dragState.draggingNodeId
    ]);
    const handleMouseUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OrgChartView.useCallback[handleMouseUp]": ()=>{
            setIsPanning(false);
            setPanStart(null);
        }
    }["OrgChartView.useCallback[handleMouseUp]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OrgChartView.useEffect": ()=>{
            if (!isPanning) return;
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
            return ({
                "OrgChartView.useEffect": ()=>{
                    window.removeEventListener("mousemove", handleMouseMove);
                    window.removeEventListener("mouseup", handleMouseUp);
                }
            })["OrgChartView.useEffect"];
        }
    }["OrgChartView.useEffect"], [
        isPanning,
        handleMouseMove,
        handleMouseUp
    ]);
    // Scroll to show content on initial load
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OrgChartView.useEffect": ()=>{
            const scrollContainer = scrollContainerRef.current;
            if (scrollContainer && positions.size > 0) {
                // Find the leftmost node position
                let minX = Infinity;
                positions.forEach({
                    "OrgChartView.useEffect": (pos)=>{
                        minX = Math.min(minX, pos.x);
                    }
                }["OrgChartView.useEffect"]);
                // Scroll to show the leftmost content with some padding
                scrollContainer.scrollLeft = Math.max(0, minX * zoom - 50);
                scrollContainer.scrollTop = 0;
            }
        }
    }["OrgChartView.useEffect"], [
        positions,
        zoom
    ]);
    const handleResizeStart = (e, panelType)=>{
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startWidth = panelType === "json" ? jsonPanelWidth : debugPanelWidth;
        const handleMouseMove = (e)=>{
            const deltaX = startX - e.clientX;
            const newWidth = startWidth + deltaX;
            const clampedWidth = Math.max(250, Math.min(800, newWidth));
            if (panelType === "json") {
                setJsonPanelWidth(clampedWidth);
            } else {
                setDebugPanelWidth(clampedWidth);
            }
        };
        const handleMouseUp = ()=>{
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    };
    const handleToggleDebugPanel = ()=>{
        const newShowDebugPanel = !showDebugPanel;
        setShowDebugPanel(newShowDebugPanel);
        // Close JSON panel when opening debug panel (mutual exclusivity)
        if (newShowDebugPanel && showJsonPanel) {
            setShowJsonPanel(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-screen bg-gray-900 flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: "\n        .custom-scrollbar::-webkit-scrollbar {\n          width: 10px;\n          height: 10px;\n        }\n        .custom-scrollbar::-webkit-scrollbar-track {\n          background: #1f2937;\n          border-radius: 5px;\n        }\n        .custom-scrollbar::-webkit-scrollbar-thumb {\n          background: #4b5563;\n          border-radius: 5px;\n          border: 2px solid #1f2937;\n        }\n        .custom-scrollbar::-webkit-scrollbar-thumb:hover {\n          background: #6b7280;\n        }\n        .custom-scrollbar::-webkit-scrollbar-corner {\n          background: #1f2937;\n        }\n      "
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-950 border-b border-gray-800 p-4 flex-shrink-0 w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-baseline gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-3xl font-bold text-white",
                                        children: data.organizationName
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                        lineNumber: 219,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-lg font-semibold text-blue-400",
                                        children: [
                                            flatNodes.length,
                                            " ",
                                            flatNodes.length === 1 ? "node" : "nodes"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                        lineNumber: 222,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                lineNumber: 218,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-400 mt-2",
                                children: data.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                lineNumber: 226,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                        lineNumber: 217,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$Toolbar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Toolbar"], {
                zoom: zoom,
                onZoomIn: ()=>setZoom(Math.min(2, zoom + 0.1)),
                onZoomOut: ()=>setZoom(Math.max(0.1, zoom - 0.1)),
                onCopyJSON: jsonState.copyJSON,
                onPasteJSON: jsonState.handlePasteJSON,
                onEditJSON: jsonState.handleOpenJsonEditor,
                onDownloadJSON: jsonState.downloadJSON,
                onRefresh: ()=>setRefreshTrigger((prev)=>prev + 1),
                showSidebar: showSidebar,
                onToggleSidebar: ()=>setShowSidebar(!showSidebar),
                showJsonPanel: showJsonPanel,
                onToggleJsonPanel: ()=>setShowJsonPanel(!showJsonPanel),
                showDebugPanel: showDebugPanel,
                onToggleDebugPanel: handleToggleDebugPanel,
                isHorizontalLayout: isHorizontalLayout,
                onToggleLayout: ()=>setIsHorizontalLayout(!isHorizontalLayout)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$Sidebar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Sidebar"], {
                        showSidebar: showSidebar,
                        flatNodes: flatNodes,
                        positions: positions
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col overflow-hidden",
                        style: {
                            minWidth: 0
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: scrollContainerRef,
                            className: "flex-1 bg-gray-800 relative custom-scrollbar",
                            onMouseDown: handleCanvasMouseDown,
                            style: {
                                cursor: isPanning ? "grabbing" : "grab",
                                overflow: isScrollEnabled ? "auto" : "hidden"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: transformWrapperRef,
                                className: "relative",
                                style: {
                                    transform: "scale(".concat(zoom, ")"),
                                    transformOrigin: "top left",
                                    width: "".concat(canvasWidth, "px"),
                                    height: "".concat(canvasHeight, "px"),
                                    minWidth: "".concat(canvasWidth, "px")
                                },
                                onDragOver: (e)=>{
                                    // Prevent default to allow drop
                                    if (dragState.draggingNodeId && dragState.lastValidDropTarget.current) {
                                        e.preventDefault();
                                    }
                                },
                                onDrop: (e)=>{
                                    // Handle drop using last valid target if mouse is not over a node
                                    if (dragState.draggingNodeId && dragState.lastValidDropTarget.current) {
                                        dragState.handleDrop(e);
                                    }
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$ConnectionsLayer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ConnectionsLayer"], {
                                        connections: connections,
                                        positions: positions,
                                        canvasWidth: canvasWidth,
                                        canvasHeight: canvasHeight,
                                        isHorizontalLayout: isHorizontalLayout
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                        lineNumber: 303,
                                        columnNumber: 15
                                    }, this),
                                    flatNodes.map((node)=>{
                                        const pos = positions.get(node.id);
                                        if (!pos) return null;
                                        const isDragging = dragState.draggingNodeId === node.id;
                                        const isDragOver = dragState.dragOverNodeId === node.id;
                                        const isReleased = dragState.releasedNodeId === node.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$OrgChartNode$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["OrgChartNode"], {
                                            node: node,
                                            position: pos,
                                            isDragging: isDragging,
                                            isDragOver: isDragOver,
                                            isReleased: isReleased,
                                            dragOverPosition: dragState.dragOverPosition,
                                            draggingNodeId: dragState.draggingNodeId,
                                            editingNode: editState.editingNode,
                                            editValue: editState.editValue,
                                            setEditValue: editState.setEditValue,
                                            onDragStart: dragState.handleDragStart,
                                            onDragEnd: dragState.handleDragEnd,
                                            onDragOver: dragState.handleDragOver,
                                            onDrop: dragState.handleDrop,
                                            onStartEdit: editState.handleStartEdit,
                                            onSaveEdit: editState.handleSaveEdit,
                                            onCancelEdit: editState.handleCancelEdit,
                                            isHorizontalLayout: isHorizontalLayout
                                        }, node.id, false, {
                                            fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                            lineNumber: 321,
                                            columnNumber: 19
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                                lineNumber: 273,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                            lineNumber: 264,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                        lineNumber: 260,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$JsonPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["JsonPanel"], {
                        showJsonPanel: showJsonPanel,
                        jsonPanelWidth: jsonPanelWidth,
                        data: data,
                        onResizeStart: (e)=>handleResizeStart(e, "json")
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                        lineNumber: 349,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$DebugPanel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DebugPanel"], {
                        showDebugPanel: showDebugPanel,
                        debugPanelWidth: debugPanelWidth,
                        debugLog: dragState.debugLog,
                        onClearLog: ()=>dragState.setDebugLog([]),
                        onResizeStart: (e)=>handleResizeStart(e, "debug")
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                        lineNumber: 357,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$components$2f$JsonEditorModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["JsonEditorModal"], {
                showJsonEditor: jsonState.showJsonEditor,
                jsonEditorValue: jsonState.jsonEditorValue,
                onValueChange: jsonState.setJsonEditorValue,
                onSave: jsonState.handleSaveJsonEdit,
                onCancel: jsonState.handleCancelJsonEdit
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
                lineNumber: 367,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx",
        lineNumber: 187,
        columnNumber: 5
    }, this);
}
_s(OrgChartView, "BaP0ZMncu6Qk1COuw+MqEPw1FKY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartDrag$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartDrag"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartEdit$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartEdit"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$hooks$2f$useOrgChartJson$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useOrgChartJson"]
    ];
});
_c = OrgChartView;
const __TURBOPACK__default__export__ = OrgChartView;
var _c;
__turbopack_context__.k.register(_c, "OrgChartView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_OrgChart_2289a013._.js.map