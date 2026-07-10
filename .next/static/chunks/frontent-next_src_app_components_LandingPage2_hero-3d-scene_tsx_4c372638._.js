(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Hero3DScene",
    ()=>Hero3DScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@react-three/fiber/dist/events-b389eeca.esm.js [client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@react-three/fiber/dist/events-b389eeca.esm.js [client] (ecmascript) <export C as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@react-three/drei/core/Environment.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MeshDistortMaterial$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@react-three/drei/core/MeshDistortMaterial.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/three/build/three.core.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/** Per-page chrome tint — now in the violet brand family (matches --mkt-accent). */ const CHROME_COLOR = {
    home: "#8b5cf6",
    fcps: "#8b5cf6",
    jcat: "#a78bfa"
};
function useReducedMotion() {
    _s();
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useReducedMotion.useEffect": ()=>{
            const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
            setReduced(mq.matches);
            const onChange = {
                "useReducedMotion.useEffect.onChange": ()=>setReduced(mq.matches)
            }["useReducedMotion.useEffect.onChange"];
            mq.addEventListener("change", onChange);
            return ({
                "useReducedMotion.useEffect": ()=>mq.removeEventListener("change", onChange)
            })["useReducedMotion.useEffect"];
        }
    }["useReducedMotion.useEffect"], []);
    return reduced;
}
_s(useReducedMotion, "PAG4zvF6+IsK2eHB7xTPE8NJ12w=");
/** Caps DPR at 2 and pauses the render loop when the tab isn't visible. */ function PerfGuard() {
    _s1();
    const { gl, invalidate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PerfGuard.useEffect": ()=>{
            gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }
    }["PerfGuard.useEffect"], [
        gl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PerfGuard.useEffect": ()=>{
            function onVis() {
                if (document.visibilityState === "visible") invalidate();
            }
            document.addEventListener("visibilitychange", onVis);
            return ({
                "PerfGuard.useEffect": ()=>document.removeEventListener("visibilitychange", onVis)
            })["PerfGuard.useEffect"];
        }
    }["PerfGuard.useEffect"], [
        invalidate
    ]);
    return null;
}
_s1(PerfGuard, "10t/9aaDB/izMFiPXPI6Qfc6BO8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"]
    ];
});
_c = PerfGuard;
/** Shared pointer-follow tilt: gentle auto-rotate plus a subtle offset toward the cursor. */ function useDriftRotation(reduced) {
    _s2();
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDriftRotation.useEffect": ()=>{
            if (reduced) return;
            function onMove(e) {
                target.current.x = (e.clientY / window.innerHeight - 0.5) * 0.4;
                target.current.y = (e.clientX / window.innerWidth - 0.5) * 0.6;
            }
            window.addEventListener("pointermove", onMove);
            return ({
                "useDriftRotation.useEffect": ()=>window.removeEventListener("pointermove", onMove)
            })["useDriftRotation.useEffect"];
        }
    }["useDriftRotation.useEffect"], [
        reduced
    ]);
    return target;
}
_s2(useDriftRotation, "ptHJ6BzsEqZmqIt0Ky/lHL4YaH4=");
function MoleculeCore(param) {
    let { reduced, color } = param;
    _s3();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drift = useDriftRotation(reduced);
    const orbits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MoleculeCore.useMemo[orbits]": ()=>[
                {
                    radius: 1.55,
                    tilt: 0.35,
                    speed: 0.35,
                    size: 0.11,
                    phase: 0
                },
                {
                    radius: 1.85,
                    tilt: -0.55,
                    speed: -0.24,
                    size: 0.09,
                    phase: 2.1
                },
                {
                    radius: 1.35,
                    tilt: 1.15,
                    speed: 0.3,
                    size: 0.08,
                    phase: 4.2
                }
            ]
    }["MoleculeCore.useMemo[orbits]"], []);
    const electronRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "MoleculeCore.useFrame": (state, delta)=>{
            if (!group.current) return;
            if (!reduced) group.current.rotation.y += delta * 0.12;
            group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
            const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
            group.current.scale.setScalar(breathe);
            if (!reduced) {
                const t = state.clock.elapsedTime;
                orbits.forEach({
                    "MoleculeCore.useFrame": (orbit, i)=>{
                        const mesh = electronRefs.current[i];
                        if (!mesh) return;
                        const angle = t * orbit.speed + orbit.phase;
                        const x = Math.cos(angle) * orbit.radius;
                        const z = Math.sin(angle) * orbit.radius;
                        const y = Math.sin(angle) * orbit.radius * Math.sin(orbit.tilt);
                        mesh.position.set(x, y, z * Math.cos(orbit.tilt));
                    }
                }["MoleculeCore.useFrame"]);
            }
        }
    }["MoleculeCore.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("icosahedronGeometry", {
                        args: [
                            0.85,
                            4
                        ]
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MeshDistortMaterial$2e$js__$5b$client$5d$__$28$ecmascript$29$__["MeshDistortMaterial"], {
                        color: color,
                        metalness: 0.92,
                        roughness: 0.22,
                        clearcoat: 1,
                        clearcoatRoughness: 0.1,
                        envMapIntensity: 1.5,
                        distort: reduced ? 0 : 0.22,
                        speed: reduced ? 0 : 1.1
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            orbits.map((orbit, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    rotation: [
                        orbit.tilt,
                        0,
                        0
                    ],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                            args: [
                                orbit.radius,
                                0.008,
                                8,
                                80
                            ]
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                            color: color,
                            transparent: true,
                            opacity: 0.25
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 114,
                            columnNumber: 11
                        }, this)
                    ]
                }, "ring-".concat(i), true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this)),
            orbits.map((orbit, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    ref: (el)=>{
                        electronRefs.current[i] = el;
                    },
                    position: [
                        orbit.radius,
                        0,
                        0
                    ],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                            args: [
                                orbit.size,
                                20,
                                20
                            ]
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                            color: "#eafbf1",
                            metalness: 0.85,
                            roughness: 0.25,
                            clearcoat: 1,
                            envMapIntensity: 1.5
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this)
                    ]
                }, "electron-".concat(i), true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s3(MoleculeCore, "+3+INlXhK7cmZkCPi5inSx3q07k=", false, function() {
    return [
        useDriftRotation,
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = MoleculeCore;
function DnaHelix(param) {
    let { reduced, color } = param;
    _s4();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drift = useDriftRotation(reduced);
    const rungs = 22;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "DnaHelix.useFrame": (state, delta)=>{
            if (!group.current) return;
            if (!reduced) group.current.rotation.y += delta * 0.3;
            group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
            const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
            group.current.scale.setScalar(breathe);
        }
    }["DnaHelix.useFrame"]);
    const strandPoints = (offset)=>Array.from({
            length: rungs
        }, (_, i)=>{
            const t = i / rungs * Math.PI * 4;
            const y = i * 0.16 - rungs * 0.16 / 2;
            return new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Vector3"](Math.sin(t + offset) * 0.7, y, Math.cos(t + offset) * 0.7);
        });
    const strandA = strandPoints(0);
    const strandB = strandPoints(Math.PI);
    const curveA = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](strandA);
    const curveB = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](strandB);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tubeGeometry", {
                        args: [
                            curveA,
                            64,
                            0.05,
                            12,
                            false
                        ]
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: color,
                        metalness: 0.9,
                        roughness: 0.22,
                        clearcoat: 1,
                        clearcoatRoughness: 0.1,
                        envMapIntensity: 1.5
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tubeGeometry", {
                        args: [
                            curveB,
                            64,
                            0.05,
                            12,
                            false
                        ]
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: "#eafbf1",
                        metalness: 0.85,
                        roughness: 0.28,
                        clearcoat: 1,
                        clearcoatRoughness: 0.15,
                        envMapIntensity: 1.5
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this),
            strandA.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    position: p.clone().lerp(strandB[i], 0.5),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                            args: [
                                0.9,
                                0.03,
                                0.03
                            ]
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 191,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                            color: color,
                            metalness: 0.8,
                            roughness: 0.3,
                            transparent: true,
                            opacity: 0.75
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                            lineNumber: 192,
                            columnNumber: 11
                        }, this)
                    ]
                }, "rung-".concat(i), true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                    lineNumber: 190,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
        lineNumber: 166,
        columnNumber: 5
    }, this);
}
_s4(DnaHelix, "LiHkvC+3u3qhRiu2v9zsheHJphQ=", false, function() {
    return [
        useDriftRotation,
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = DnaHelix;
function ChromeRibbon(param) {
    let { reduced, color } = param;
    _s5();
    const group = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drift = useDriftRotation(reduced);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "ChromeRibbon.useFrame": (state)=>{
            if (!group.current) return;
            if (!reduced) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.35 + state.clock.elapsedTime * 0.08;
            group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
            const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
            group.current.scale.setScalar(breathe);
        }
    }["ChromeRibbon.useFrame"]);
    const ribbonPoints = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ChromeRibbon.useMemo[ribbonPoints]": ()=>{
            const pts = [];
            for(let x = -1.6; x <= 1.6; x += 0.04){
                const phase = (x + 1.6) * 2.2 % 1.6;
                let y = 0;
                if (phase < 0.18) y = -phase * 2.4;
                else if (phase < 0.32) y = -0.43 + (phase - 0.18) * 5.9;
                else if (phase < 0.46) y = 0.4 - (phase - 0.32) * 7.1;
                pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Vector3"](x, y * 0.55, Math.sin(x * 1.3) * 0.35));
            }
            return pts;
        }
    }["ChromeRibbon.useMemo[ribbonPoints]"], []);
    const ribbonCurve = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](ribbonPoints);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: group,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tubeGeometry", {
                        args: [
                            ribbonCurve,
                            100,
                            0.06,
                            16,
                            false
                        ]
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: color,
                        metalness: 0.9,
                        roughness: 0.2,
                        clearcoat: 1,
                        clearcoatRoughness: 0.1,
                        envMapIntensity: 1.5
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 229,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    0.05,
                    -0.4
                ],
                rotation: [
                    0.2,
                    0.3,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                        args: [
                            1.1,
                            0.03,
                            16,
                            60
                        ]
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: "#eafbf1",
                        metalness: 0.85,
                        roughness: 0.28,
                        clearcoat: 1,
                        transparent: true,
                        opacity: 0.55
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                        lineNumber: 240,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
        lineNumber: 226,
        columnNumber: 5
    }, this);
}
_s5(ChromeRibbon, "yu8VFEF69o3KTc43vWlLTpZlRg4=", false, function() {
    return [
        useDriftRotation,
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$b389eeca$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c3 = ChromeRibbon;
function Scene(param) {
    let { variant, reduced } = param;
    const color = CHROME_COLOR[variant];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                intensity: 0.6
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    3,
                    4,
                    2
                ],
                intensity: 1.4
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    -3,
                    -2,
                    -2
                ],
                intensity: 0.4,
                color: "#eafbf1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            !reduced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Environment"], {
                preset: "studio"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 260,
                columnNumber: 20
            }, this),
            variant === "home" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MoleculeCore, {
                reduced: reduced,
                color: color
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 261,
                columnNumber: 30
            }, this),
            variant === "fcps" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DnaHelix, {
                reduced: reduced,
                color: color
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 262,
                columnNumber: 30
            }, this),
            variant === "jcat" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChromeRibbon, {
                reduced: reduced,
                color: color
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 263,
                columnNumber: 30
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PerfGuard, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c4 = Scene;
function Hero3DScene(param) {
    let { variant } = param;
    _s6();
    const reduced = useReducedMotion();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: "100%",
            height: 260,
            position: "relative"
        },
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            camera: {
                position: [
                    0,
                    0,
                    4.2
                ],
                fov: 45
            },
            dpr: [
                1,
                2
            ],
            gl: {
                antialias: true,
                alpha: true
            },
            style: {
                background: "transparent"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Scene, {
                variant: variant,
                reduced: reduced
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
                lineNumber: 289,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
            lineNumber: 283,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx",
        lineNumber: 279,
        columnNumber: 5
    }, this);
}
_s6(Hero3DScene, "/JSVQSdN2dVjcj5yyuX/KnOybKE=", false, function() {
    return [
        useReducedMotion
    ];
});
_c5 = Hero3DScene;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "PerfGuard");
__turbopack_context__.k.register(_c1, "MoleculeCore");
__turbopack_context__.k.register(_c2, "DnaHelix");
__turbopack_context__.k.register(_c3, "ChromeRibbon");
__turbopack_context__.k.register(_c4, "Scene");
__turbopack_context__.k.register(_c5, "Hero3DScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx [client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx [client] (ecmascript)"));
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_LandingPage2_hero-3d-scene_tsx_4c372638._.js.map