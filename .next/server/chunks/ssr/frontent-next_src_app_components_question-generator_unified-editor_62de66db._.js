module.exports = [
"[project]/frontent-next/src/app/components/question-generator/unified-editor/FontSizeExtension.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "FontSize",
    ()=>FontSize
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/core [external] (@tiptap/core, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
function normalizeFontSize(fontSize) {
    const value = String(fontSize).replace("px", "").trim();
    return value.match(/^\d+$/) ? value : "";
}
// Simple, direct function to find font size class
function findFontSizeClass(element) {
    // Check element itself
    const classAttr = element.getAttribute("class") || element.className || "";
    if (typeof classAttr === "string") {
        const match = classAttr.match(/\btiptap-fs-(\d+)\b/);
        if (match?.[1]) return match[1];
    }
    // Check direct children (most common case)
    for(let i = 0; i < element.children.length; i++){
        const child = element.children[i];
        const childClass = child.getAttribute("class") || child.className || "";
        if (typeof childClass === "string") {
            const match = childClass.match(/\btiptap-fs-(\d+)\b/);
            if (match?.[1]) return match[1];
        }
    }
    // Check parent (TipTap might wrap)
    let parent = element.parentElement;
    let depth = 0;
    while(parent && depth < 2){
        const parentClass = parent.getAttribute("class") || parent.className || "";
        if (typeof parentClass === "string") {
            const match = parentClass.match(/\btiptap-fs-(\d+)\b/);
            if (match?.[1]) return match[1];
        }
        parent = parent.parentElement;
        depth++;
    }
    return null;
}
const FontSize = __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__["Extension"].create({
    name: "fontSize",
    addGlobalAttributes () {
        return [
            {
                types: [
                    "textStyle"
                ],
                attributes: {
                    fontSize: {
                        default: null,
                        parseHTML: (element)=>{
                            const el = element;
                            // CRITICAL: When font size is the ONLY mark (no bold/italic), 
                            // TipTap might not call parseHTML on the right element
                            // So we need to be very thorough in finding the class
                            // First, check the element itself
                            const fontSize = findFontSizeClass(el);
                            if (fontSize) {
                                return fontSize;
                            }
                            // Also check if this is a span with the class (common case)
                            // TipTap might wrap text in spans, so check all spans in the tree
                            if (el.tagName === 'SPAN' || el.tagName === 'span') {
                                const classAttr = el.getAttribute("class") || el.className || "";
                                if (typeof classAttr === "string") {
                                    const match = classAttr.match(/\btiptap-fs-(\d+)\b/);
                                    if (match?.[1]) return match[1];
                                }
                            }
                            // Check all descendant spans (TipTap might nest)
                            const descendantSpans = el.querySelectorAll('span[class*="tiptap-fs-"]');
                            for (const span of Array.from(descendantSpans)){
                                const spanEl = span;
                                const spanClass = spanEl.getAttribute("class") || "";
                                const match = spanClass.match(/\btiptap-fs-(\d+)\b/);
                                if (match?.[1]) return match[1];
                            }
                            // Fallback to inline style
                            const styleAttr = el.getAttribute("style");
                            if (styleAttr) {
                                const match = styleAttr.match(/font-size\s*:\s*(\d+)px/i);
                                if (match?.[1]) return match[1];
                            }
                            return null;
                        },
                        renderHTML: (attributes)=>{
                            if (!attributes.fontSize) {
                                return {};
                            }
                            const size = normalizeFontSize(attributes.fontSize);
                            return size ? {
                                class: `tiptap-fs-${size}`
                            } : {};
                        }
                    }
                }
            }
        ];
    },
    addCommands () {
        return {
            setFontSize: (fontSize)=>({ chain })=>{
                    const sizeValue = fontSize.replace("px", "").trim();
                    return chain().setMark("textStyle", {
                        fontSize: sizeValue
                    }).run();
                },
            unsetFontSize: ()=>({ chain })=>{
                    return chain().setMark("textStyle", {
                        fontSize: null
                    }).removeEmptyTextStyle().run();
                }
        };
    }
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/FontFamilyExtension.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "FontFamily",
    ()=>FontFamily
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/core [external] (@tiptap/core, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const FontFamily = __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$core__$5b$external$5d$__$2840$tiptap$2f$core$2c$__esm_import$29$__["Extension"].create({
    name: "fontFamily",
    addGlobalAttributes () {
        return [
            {
                types: [
                    "textStyle"
                ],
                attributes: {
                    fontFamily: {
                        default: null,
                        parseHTML: (element)=>{
                            const fontFamily = element.style.fontFamily;
                            return fontFamily ? fontFamily.replace(/['"]+/g, "") : null;
                        },
                        renderHTML: (attributes)=>{
                            if (!attributes.fontFamily) {
                                return {};
                            }
                            return {
                                style: `font-family: ${attributes.fontFamily}`
                            };
                        }
                    }
                }
            }
        ];
    },
    addCommands () {
        return {
            setFontFamily: (fontFamily)=>({ chain })=>{
                    return chain().setMark("textStyle", {
                        fontFamily
                    }).run();
                },
            unsetFontFamily: ()=>({ chain })=>{
                    return chain().setMark("textStyle", {
                        fontFamily: null
                    }).removeEmptyTextStyle().run();
                }
        };
    }
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>RichTextEditor
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/react [external] (@tiptap/react, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/starter-kit [external] (@tiptap/starter-kit, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-link [external] (@tiptap/extension-link, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-image [external] (@tiptap/extension-image, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-underline [external] (@tiptap/extension-underline, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-strike [external] (@tiptap/extension-strike, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table [external] (@tiptap/extension-table, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-header [external] (@tiptap/extension-table-header, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-row [external] (@tiptap/extension-table-row, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-cell [external] (@tiptap/extension-table-cell, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-text-align [external] (@tiptap/extension-text-align, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$subscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$subscript$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-subscript [external] (@tiptap/extension-subscript, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$superscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$superscript$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-superscript [external] (@tiptap/extension-superscript, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-text-style [external] (@tiptap/extension-text-style, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-color [external] (@tiptap/extension-color, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-highlight [external] (@tiptap/extension-highlight, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/FontSizeExtension.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/FontFamilyExtension.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/table-html-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$subscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$subscript$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$superscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$superscript$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$subscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$subscript$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$superscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$superscript$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function RichTextEditor({ content, onChange, placeholder = "Click to edit...", className, editable = true, editorRef }) {
    const isUpdatingRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const isTypingRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const isFocusedRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const lastEmittedHtmlRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const onChangeTimeoutRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const editor = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__["useEditor"])({
        extensions: [
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__["default"].configure({
                bulletList: {
                    keepMarks: true
                },
                orderedList: {
                    keepMarks: true
                },
                codeBlock: {
                    HTMLAttributes: {
                        class: "bg-muted p-4 rounded-lg font-mono text-sm"
                    }
                },
                horizontalRule: {},
                strike: false,
                underline: false,
                link: false
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__["default"].configure({
                openOnClick: false,
                autolink: true,
                HTMLAttributes: {
                    class: "text-primary underline"
                }
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__["default"].configure({
                inline: true,
                HTMLAttributes: {
                    class: "max-w-full h-auto rounded-lg"
                }
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__["default"].configure({
                types: [
                    "heading",
                    "paragraph",
                    "tableHeader",
                    "tableCell"
                ]
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$subscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$subscript$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$superscript__$5b$external$5d$__$2840$tiptap$2f$extension$2d$superscript$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__["TextStyle"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__["default"].configure({
                multicolor: true
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["FontSize"],
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["FontFamily"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__["Table"].configure({
                resizable: true,
                allowTableNodeSelection: true,
                HTMLAttributes: {
                    class: "border-collapse border border-border my-4",
                    style: "border: 2px solid #000000; width: 100%;"
                }
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__["default"].extend({
                content: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TIPTAP_TABLE_CELL_CONTENT"],
                addAttributes () {
                    const parentAttrs = this.parent?.() || {};
                    return {
                        ...parentAttrs,
                        textAlign: {
                            default: "left",
                            parseHTML: (element)=>element.style.textAlign || element.getAttribute("data-text-align") || "left",
                            renderHTML: (attributes)=>{
                                const styles = [
                                    `text-align: ${attributes.textAlign}`
                                ];
                                return {
                                    "data-text-align": attributes.textAlign,
                                    style: styles.join("; ")
                                };
                            }
                        },
                        textColor: {
                            default: null,
                            parseHTML: (element)=>element.style.color || element.getAttribute("data-text-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.textColor) {
                                    return {};
                                }
                                return {
                                    "data-text-color": attributes.textColor,
                                    style: `color: ${attributes.textColor}`
                                };
                            }
                        },
                        backgroundColor: {
                            default: null,
                            parseHTML: (element)=>element.style.backgroundColor || element.getAttribute("data-background-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.backgroundColor) {
                                    return {};
                                }
                                return {
                                    "data-background-color": attributes.backgroundColor,
                                    style: `background-color: ${attributes.backgroundColor}`
                                };
                            }
                        },
                        borderColor: {
                            default: null,
                            parseHTML: (element)=>element.style.borderColor || element.getAttribute("data-border-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.borderColor) {
                                    return {};
                                }
                                return {
                                    "data-border-color": attributes.borderColor,
                                    style: `border-color: ${attributes.borderColor}`
                                };
                            }
                        }
                    };
                },
                parseHTML () {
                    return [
                        {
                            tag: 'td'
                        }
                    ];
                },
                renderHTML ({ HTMLAttributes }) {
                    return [
                        "td",
                        HTMLAttributes,
                        0
                    ];
                }
            }),
            // Use extended TableHeader instead of base one to avoid duplicate extension warning
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__["default"].extend({
                content: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TIPTAP_TABLE_CELL_CONTENT"],
                addAttributes () {
                    const parentAttrs = this.parent?.() || {};
                    return {
                        ...parentAttrs,
                        textAlign: {
                            default: "left",
                            parseHTML: (element)=>element.style.textAlign || element.getAttribute("data-text-align") || "left",
                            renderHTML: (attributes)=>{
                                const styles = [
                                    `text-align: ${attributes.textAlign}`
                                ];
                                return {
                                    "data-text-align": attributes.textAlign,
                                    style: styles.join("; ")
                                };
                            }
                        },
                        textColor: {
                            default: null,
                            parseHTML: (element)=>element.style.color || element.getAttribute("data-text-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.textColor) {
                                    return {};
                                }
                                return {
                                    "data-text-color": attributes.textColor,
                                    style: `color: ${attributes.textColor}`
                                };
                            }
                        },
                        backgroundColor: {
                            default: null,
                            parseHTML: (element)=>element.style.backgroundColor || element.getAttribute("data-background-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.backgroundColor) {
                                    return {};
                                }
                                return {
                                    "data-background-color": attributes.backgroundColor,
                                    style: `background-color: ${attributes.backgroundColor}`
                                };
                            }
                        },
                        borderColor: {
                            default: null,
                            parseHTML: (element)=>element.style.borderColor || element.getAttribute("data-border-color"),
                            renderHTML: (attributes)=>{
                                if (!attributes.borderColor) {
                                    return {};
                                }
                                return {
                                    "data-border-color": attributes.borderColor,
                                    style: `border-color: ${attributes.borderColor}`
                                };
                            }
                        }
                    };
                },
                parseHTML () {
                    return [
                        {
                            tag: 'th'
                        }
                    ];
                },
                renderHTML ({ HTMLAttributes }) {
                    return [
                        "th",
                        HTMLAttributes,
                        0
                    ];
                }
            })
        ],
        content: content || "<p></p>",
        editable,
        immediatelyRender: false,
        onUpdate: ({ editor })=>{
            if (isUpdatingRef.current) return;
            isTypingRef.current = true;
            // Debounce onChange to prevent excessive re-renders and cursor loss
            if (onChangeTimeoutRef.current) {
                clearTimeout(onChangeTimeoutRef.current);
            }
            onChangeTimeoutRef.current = setTimeout(()=>{
                const html = editor.getHTML();
                lastEmittedHtmlRef.current = html;
                onChange(html);
                if (!editor.isFocused) {
                    isTypingRef.current = false;
                }
            }, 300); // 300ms debounce
        },
        editorProps: {
            attributes: {
                class: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("prose prose-sm dark:prose-invert max-w-none focus:outline-none", className)
            }
        }
    });
    // Expose editor instance via ref
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (editor && editorRef) {
            editorRef(editor);
        }
        return ()=>{
            // Cleanup: remove editor ref when component unmounts
            if (editorRef) {
                editorRef(null);
            }
        };
    }, [
        editor,
        editorRef
    ]);
    // Cleanup timeout on unmount
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        return ()=>{
            if (onChangeTimeoutRef.current) {
                clearTimeout(onChangeTimeoutRef.current);
            }
        };
    }, []);
    // Track focus/blur and flush pending changes on blur
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!editor) return;
        const handleFocus = ()=>{
            isFocusedRef.current = true;
        };
        const handleBlur = ()=>{
            isFocusedRef.current = false;
            if (onChangeTimeoutRef.current) {
                clearTimeout(onChangeTimeoutRef.current);
                onChangeTimeoutRef.current = null;
            }
            const html = editor.getHTML();
            lastEmittedHtmlRef.current = html;
            onChange(html);
            isTypingRef.current = false;
        };
        editor.on("focus", handleFocus);
        editor.on("blur", handleBlur);
        return ()=>{
            editor.off("focus", handleFocus);
            editor.off("blur", handleBlur);
        };
    }, [
        editor,
        onChange
    ]);
    // Helper function to normalize list HTML and remove excessive spacing
    const normalizeListHTML = (html)=>{
        if (!html || !html.includes('<li')) return html;
        let normalized = html;
        // IMPORTANT: Preserve all classes (especially tiptap-fs-* and tiptap-ff-* for font size/family)
        // Only remove <p> tags inside <li> elements, but preserve all attributes including classes
        // Remove <p> tags inside <li> elements (TipTap doesn't use them, they cause spacing issues)
        // But preserve nested <ul>/<ol> structures inside <li>
        const processListItem = (content)=>{
            // First, check if this content contains nested lists - if so, preserve them
            const hasNestedList = /<[uo]l[\s>]/.test(content);
            if (hasNestedList) {
                // For items with nested lists, be more careful
                // Remove <p> tags but preserve the nested list structure and font size classes
                // Extract classes from <p> tags before removing them
                const pTagMatches = Array.from(content.matchAll(/<p([^>]*)>([\s\S]*?)<\/p>/gi));
                let preservedClasses = [];
                for (const pMatch of pTagMatches){
                    const pAttrs = pMatch[1] || "";
                    const classMatch = pAttrs.match(/class\s*=\s*["']([^"']+)["']/i);
                    if (classMatch?.[1]) {
                        const classes = classMatch[1].split(/\s+/);
                        const fontClasses = classes.filter((c)=>c.startsWith('tiptap-fs-') || c.startsWith('tiptap-ff-'));
                        preservedClasses.push(...fontClasses);
                    }
                }
                let cleaned = content// Remove <p> tags that wrap everything (but not nested lists)
                .replace(/^<p[^>]*>([\s\S]*?)<\/p>$/gi, '$1')// Remove <p> tags that are direct children (but preserve nested lists)
                .replace(/<p[^>]*>([^<]*(?:<[uo]l[\s\S]*?<\/[uo]l>)?[^<]*)<\/p>/gi, '$1')// Remove standalone <p> tags (not containing lists)
                .replace(/<p[^>]*>([^<]*)<\/p>/gi, '$1')// Remove <div> tags
                .replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '')// Normalize whitespace but preserve list structure
                .replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+(?=<)/g, '') // Remove spaces before tags
                .replace(/>\s+/g, '> ') // Normalize spaces after tags
                ;
                // If we have preserved classes and content doesn't already have them, wrap in span
                if (preservedClasses.length > 0) {
                    const uniqueClasses = [
                        ...new Set(preservedClasses)
                    ].join(' ');
                    if (!cleaned.includes(`class="${uniqueClasses}"`) && !cleaned.includes(`class='${uniqueClasses}'`) && !cleaned.includes(uniqueClasses.split(' ')[0])) {
                        // Wrap only the non-list content in span, preserving nested lists
                        if (cleaned.match(/^[^<]*<[uo]l/)) {
                            // Content starts with text before list - wrap the text part
                            cleaned = cleaned.replace(/^([^<]*)(<[uo]l[\s\S]*)$/, `<span class="${uniqueClasses}">$1</span>$2`);
                        } else if (cleaned.match(/<\/[uo]l>[^<]*$/)) {
                            // Content ends with text after list - wrap the text part
                            cleaned = cleaned.replace(/^([\s\S]*<\/[uo]l>)([^<]*)$/, `$1<span class="${uniqueClasses}">$2</span>`);
                        } else {
                            // No lists, wrap everything
                            cleaned = `<span class="${uniqueClasses}">${cleaned}</span>`;
                        }
                    }
                }
                return cleaned;
            } else {
                // For items without nested lists, remove <p> and <div> tags but preserve their classes on content
                // Extract classes from <p> tags before removing them
                const pTagMatches = Array.from(content.matchAll(/<p([^>]*)>([\s\S]*?)<\/p>/gi));
                let preservedClasses = [];
                for (const pMatch of pTagMatches){
                    const pAttrs = pMatch[1] || "";
                    const classMatch = pAttrs.match(/class\s*=\s*["']([^"']+)["']/i);
                    if (classMatch?.[1]) {
                        const classes = classMatch[1].split(/\s+/);
                        const fontClasses = classes.filter((c)=>c.startsWith('tiptap-fs-') || c.startsWith('tiptap-ff-'));
                        preservedClasses.push(...fontClasses);
                    }
                }
                let cleaned = content.replace(/<p[^>]*>/gi, '').replace(/<\/p>/gi, '').replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '').replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
                // If we have preserved classes and content doesn't already have them, wrap in span
                if (preservedClasses.length > 0) {
                    const uniqueClasses = [
                        ...new Set(preservedClasses)
                    ].join(' ');
                    if (!cleaned.includes(`class="${uniqueClasses}"`) && !cleaned.includes(`class='${uniqueClasses}'`) && !cleaned.includes(uniqueClasses.split(' ')[0])) {
                        cleaned = `<span class="${uniqueClasses}">${cleaned}</span>`;
                    }
                }
                return cleaned;
            }
        };
        // Process list items, handling nested lists carefully
        // IMPORTANT: When removing <p> tags, preserve their classes by wrapping content in <span>
        // Also check for existing <span> tags with font size classes and preserve them
        // Use a recursive approach to handle deeply nested lists
        let changed = true;
        let iterations = 0;
        while(changed && iterations < 10){
            const before = normalized;
            normalized = normalized.replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi, (match, liAttrs, content)=>{
                // Before processing, extract classes from <p> tags that will be removed
                const pTagMatches = Array.from(content.matchAll(/<p([^>]*)>([\s\S]*?)<\/p>/gi));
                let preservedClasses = [];
                for (const pMatch of pTagMatches){
                    const pAttrs = pMatch[1] || "";
                    const classMatch = pAttrs.match(/class\s*=\s*["']([^"']+)["']/i);
                    if (classMatch?.[1]) {
                        // Extract font size and font family classes
                        const classes = classMatch[1].split(/\s+/);
                        const fontClasses = classes.filter((c)=>c.startsWith('tiptap-fs-') || c.startsWith('tiptap-ff-'));
                        preservedClasses.push(...fontClasses);
                    }
                }
                // Also check for existing <span> tags with font size classes in the content
                const spanTagMatches = Array.from(content.matchAll(/<span([^>]*)>([\s\S]*?)<\/span>/gi));
                for (const spanMatch of spanTagMatches){
                    const spanAttrs = spanMatch[1] || "";
                    const classMatch = spanAttrs.match(/class\s*=\s*["']([^"']+)["']/i);
                    if (classMatch?.[1]) {
                        const classes = classMatch[1].split(/\s+/);
                        const fontClasses = classes.filter((c)=>c.startsWith('tiptap-fs-') || c.startsWith('tiptap-ff-'));
                        preservedClasses.push(...fontClasses);
                    }
                }
                const cleaned = processListItem(content);
                // If we have preserved classes and content doesn't already have them, wrap in span
                if (preservedClasses.length > 0) {
                    const uniqueClasses = [
                        ...new Set(preservedClasses)
                    ].join(' ');
                    // Check if cleaned content already has these classes (might be in existing spans)
                    const hasClasses = cleaned.includes(`class="${uniqueClasses}"`) || cleaned.includes(`class='${uniqueClasses}'`) || uniqueClasses.split(' ').some((cls)=>cleaned.includes(cls));
                    if (!hasClasses) {
                        // Wrap content in span with preserved classes
                        return `<li${liAttrs || ''}><span class="${uniqueClasses}">${cleaned}</span></li>`;
                    }
                }
                return `<li${liAttrs || ''}>${cleaned}</li>`;
            });
            changed = normalized !== before;
            iterations++;
        }
        // Remove excessive whitespace between list items
        normalized = normalized.replace(/(<\/li>)\s+(<li)/gi, '$1$2');
        // Remove empty paragraphs before/after lists
        normalized = normalized.replace(/<p[^>]*>\s*<\/p>\s*(<[uo]l)/gi, '$1');
        normalized = normalized.replace(/(<\/[uo]l>)\s*<p[^>]*>\s*<\/p>/gi, '$1');
        return normalized;
    };
    // Update editor content when prop changes (external only — never while user is editing)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!editor) return;
        // Don't reset content while the user is actively editing
        if (isTypingRef.current || isFocusedRef.current || editor.isFocused) return;
        const normalizedContent = normalizeListHTML(content || "<p></p>");
        const currentHtml = editor.getHTML();
        // Skip if editor already has this content
        if (normalizedContent === currentHtml) return;
        // Skip parent echo of our own recent onChange (TipTap HTML can differ slightly from prop)
        if (lastEmittedHtmlRef.current && (content === lastEmittedHtmlRef.current || normalizedContent === normalizeListHTML(lastEmittedHtmlRef.current))) {
            return;
        }
        if (content !== currentHtml) {
            isUpdatingRef.current = true;
            // Set content - TipTap will parse the HTML
            editor.commands.setContent(normalizedContent, {
                emitUpdate: false
            });
            // CRITICAL FIX: After setContent, FORCE apply font size marks
            // This is especially important when font size is the ONLY mark (no bold/italic)
            // TipTap might not create textStyle mark in this case, so we force it
            // Use setTimeout to ensure TipTap has finished parsing
            setTimeout(()=>{
                const htmlHasFontSize = normalizedContent.includes('tiptap-fs-');
                if (!htmlHasFontSize) {
                    isUpdatingRef.current = false;
                    return;
                }
                // Parse HTML to find all font size classes
                // IMPORTANT: Also check within table cells (td, th) for font size classes
                const parser = new DOMParser();
                const doc = parser.parseFromString(normalizedContent, 'text/html');
                const htmlElements = doc.querySelectorAll('[class*="tiptap-fs-"]');
                // Also check for font size classes within table cells
                const tableCells = doc.querySelectorAll('td[class*="tiptap-fs-"], th[class*="tiptap-fs-"], td [class*="tiptap-fs-"], th [class*="tiptap-fs-"]');
                if (htmlElements.length === 0 && tableCells.length === 0) {
                    isUpdatingRef.current = false;
                    return;
                }
                const { state } = editor;
                const { tr } = state;
                let hasChanges = false;
                // Build a map of text content to font sizes
                const textToFontSize = new Map();
                // Process regular elements
                for (const htmlEl of Array.from(htmlElements)){
                    const el = htmlEl;
                    const className = el.getAttribute("class") || "";
                    const match = className.match(/\btiptap-fs-(\d+)\b/);
                    if (!match?.[1]) continue;
                    const fontSize = match[1];
                    const text = el.textContent?.trim() || "";
                    if (text) {
                        // Store the longest text match (most specific)
                        const existing = textToFontSize.get(text);
                        if (!existing || text.length > existing.length) {
                            textToFontSize.set(text, fontSize);
                        }
                    }
                }
                // Process table cells - check both the cell itself and its children
                for (const cellEl of Array.from(tableCells)){
                    const el = cellEl;
                    // Check if the cell itself has the class
                    const cellClassName = el.getAttribute("class") || "";
                    let match = cellClassName.match(/\btiptap-fs-(\d+)\b/);
                    let fontSize = null;
                    if (match?.[1]) {
                        fontSize = match[1];
                    } else {
                        // Check children for font size classes
                        const childWithFontSize = el.querySelector('[class*="tiptap-fs-"]');
                        if (childWithFontSize) {
                            const childClassName = childWithFontSize.getAttribute("class") || "";
                            match = childClassName.match(/\btiptap-fs-(\d+)\b/);
                            if (match?.[1]) {
                                fontSize = match[1];
                            }
                        }
                    }
                    if (fontSize) {
                        const text = el.textContent?.trim() || "";
                        if (text) {
                            const existing = textToFontSize.get(text);
                            if (!existing || text.length > existing.length) {
                                textToFontSize.set(text, fontSize);
                            }
                        }
                    }
                }
                // Apply marks to ALL text nodes that match (including those in table cells)
                // The descendants method will traverse all nodes including table cells
                // Use the same aggressive approach for both regular text and table cell content
                state.doc.descendants((node, pos)=>{
                    if (!node.isText || !node.text) return true;
                    const nodeText = node.text.trim();
                    if (!nodeText) return true;
                    // Check if this text node matches any of our stored text patterns
                    for (const [searchText, fontSize] of textToFontSize.entries()){
                        // Match if texts overlap significantly
                        if (nodeText.includes(searchText) || searchText.includes(nodeText) || nodeText.substring(0, Math.min(20, nodeText.length)) === searchText.substring(0, Math.min(20, searchText.length))) {
                            // Check if mark already exists
                            const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                            if (!hasMark) {
                                // FORCE apply font size mark - this works even when it's the only mark
                                // This works for both regular text and table cell content
                                // Use nodesBetween to ensure we apply to all text nodes in the range
                                state.doc.nodesBetween(pos, pos + node.nodeSize, (textNode, textPos)=>{
                                    if (textNode.isText) {
                                        const textHasMark = textNode.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                        if (!textHasMark) {
                                            tr.addMark(textPos, textPos + textNode.nodeSize, state.schema.marks.textStyle.create({
                                                fontSize
                                            }));
                                            hasChanges = true;
                                        }
                                    }
                                    return true;
                                });
                                break; // Found match, move to next node
                            }
                        }
                    }
                    return true;
                });
                // Apply transaction if we made changes
                if (hasChanges) {
                    editor.view.dispatch(tr);
                }
                isUpdatingRef.current = false;
            }, 100); // Small delay to ensure TipTap has finished
            // SECOND PASS: After DOM is fully rendered, check DOM elements
            // This catches cases where HTML was parsed but marks weren't applied
            // IMPORTANT: This pass specifically handles table cells which might need special treatment
            setTimeout(()=>{
                // Editor might be destroyed or not yet mounted at this point
                if (!editor || !editor.view || editor.isDestroyed) {
                    return;
                }
                const editorDOM = editor.view.dom;
                const elementsWithFontSize = editorDOM.querySelectorAll('[class*="tiptap-fs-"]');
                // Also check for font size classes within table cells in the DOM
                const tableCellsWithFontSize = editorDOM.querySelectorAll('td[class*="tiptap-fs-"], th[class*="tiptap-fs-"], td [class*="tiptap-fs-"], th [class*="tiptap-fs-"]');
                // Also check the HTML content directly to find font size classes
                // This catches cases where TipTap might not have rendered the classes yet
                const htmlContent = normalizedContent || content || "";
                const hasFontSizeInContent = htmlContent.includes('tiptap-fs-');
                if (elementsWithFontSize.length > 0 || tableCellsWithFontSize.length > 0 || hasFontSizeInContent) {
                    const { state, view } = editor;
                    const { tr } = state;
                    let hasChanges = false;
                    // Process each element with font size class (including table cells)
                    const allElementsToProcess = [
                        ...Array.from(elementsWithFontSize),
                        ...Array.from(tableCellsWithFontSize)
                    ];
                    for (const el of allElementsToProcess){
                        const htmlEl = el;
                        // Check if this is a table cell (td or th)
                        const isTableCell = htmlEl.tagName === 'TD' || htmlEl.tagName === 'TH';
                        // Get font size - check the element itself first, then children
                        let fontSize = null;
                        let className = htmlEl.getAttribute("class") || "";
                        let match = className.match(/\btiptap-fs-(\d+)\b/);
                        if (match?.[1]) {
                            fontSize = match[1];
                        } else {
                            // Check children for font size classes (works for both regular elements and table cells)
                            const childWithFontSize = htmlEl.querySelector('[class*="tiptap-fs-"]');
                            if (childWithFontSize) {
                                className = childWithFontSize.getAttribute("class") || "";
                                match = className.match(/\btiptap-fs-(\d+)\b/);
                                if (match?.[1]) {
                                    fontSize = match[1];
                                }
                            }
                        }
                        if (!fontSize) continue;
                        const text = htmlEl.textContent || "";
                        if (!text.trim()) continue;
                        // SPECIAL HANDLING FOR TABLE CELLS: Use TreeWalker to find ALL text nodes
                        // This is especially important when font size is the ONLY mark
                        // Apply the same aggressive approach as regular text
                        if (isTableCell) {
                            try {
                                // Use TreeWalker to find all text nodes in the table cell
                                const walker = document.createTreeWalker(htmlEl, NodeFilter.SHOW_TEXT, null);
                                let textNode;
                                while(textNode = walker.nextNode()){
                                    if (textNode.textContent && textNode.textContent.trim()) {
                                        try {
                                            // Get the position of the text node in the document
                                            const startPos = view.posAtDOM(textNode, 0);
                                            const endPos = view.posAtDOM(textNode, textNode.textContent.length);
                                            if (startPos !== null && endPos !== null && endPos > startPos) {
                                                // Use nodesBetween to check ALL text nodes in this range
                                                // This ensures we apply marks even when font size is the only mark
                                                state.doc.nodesBetween(startPos, endPos, (node, pos)=>{
                                                    if (node.isText) {
                                                        // Check if this text node already has the font size mark
                                                        const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                                        if (!hasMark) {
                                                            // Apply the font size mark to this specific text node
                                                            // This works even when font size is the ONLY mark
                                                            tr.addMark(pos, pos + node.nodeSize, state.schema.marks.textStyle.create({
                                                                fontSize
                                                            }));
                                                            hasChanges = true;
                                                        }
                                                    }
                                                    return true;
                                                });
                                            }
                                        } catch (e) {
                                            // If DOM mapping fails, continue to next text node
                                            console.warn("Error getting posAtDOM for table cell text node:", e);
                                        }
                                    }
                                }
                                continue; // Skip the regular processing for table cells
                            } catch (e) {
                                // If TreeWalker fails, fall through to regular processing
                                console.warn("Error using TreeWalker for table cell:", e);
                            }
                        }
                        // Regular processing for non-table-cell elements
                        // Find position in document using TipTap's DOM mapping
                        try {
                            // Find first text node in the element
                            let firstTextNode = null;
                            let lastTextNode = null;
                            const walker = document.createTreeWalker(htmlEl, NodeFilter.SHOW_TEXT, null);
                            let node = walker.nextNode();
                            if (node) {
                                firstTextNode = node;
                                lastTextNode = node;
                                while(node = walker.nextNode()){
                                    lastTextNode = node;
                                }
                            }
                            if (firstTextNode && lastTextNode) {
                                // Get positions from text nodes
                                const startPos = view.posAtDOM(firstTextNode, 0);
                                const endPos = view.posAtDOM(lastTextNode, lastTextNode.textContent?.length || 0);
                                if (startPos !== null && endPos !== null && endPos > startPos) {
                                    // Check ALL text nodes in this range to see if they have the mark
                                    let needsMark = false;
                                    state.doc.nodesBetween(startPos, endPos, (node, pos)=>{
                                        if (node.isText) {
                                            const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                            if (!hasMark) {
                                                needsMark = true;
                                            }
                                        }
                                    });
                                    if (needsMark) {
                                        // Apply font size mark to the entire range
                                        tr.addMark(startPos, endPos, state.schema.marks.textStyle.create({
                                            fontSize
                                        }));
                                        hasChanges = true;
                                    }
                                }
                            } else {
                                // No text nodes found, try direct element mapping
                                const startPos = view.posAtDOM(htmlEl, 0);
                                if (startPos !== null) {
                                    // Find the end by getting the next sibling or parent end
                                    let endPos = startPos + text.length;
                                    const $start = state.doc.resolve(startPos);
                                    const node = $start.nodeAfter || $start.parent;
                                    if (node) {
                                        endPos = startPos + node.nodeSize;
                                    }
                                    if (endPos > startPos) {
                                        // Check if mark exists in this range
                                        let needsMark = false;
                                        state.doc.nodesBetween(startPos, endPos, (node)=>{
                                            if (node.isText) {
                                                const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                                if (!hasMark) {
                                                    needsMark = true;
                                                }
                                            }
                                        });
                                        if (needsMark) {
                                            tr.addMark(startPos, endPos, state.schema.marks.textStyle.create({
                                                fontSize
                                            }));
                                            hasChanges = true;
                                        }
                                    }
                                }
                            }
                        } catch (e) {
                            // If DOM mapping fails, use text search as fallback
                            const searchText = text.trim().substring(0, Math.min(50, text.length));
                            if (searchText) {
                                let found = false;
                                state.doc.descendants((node, pos)=>{
                                    if (found) return false;
                                    if (!node.isText || !node.text) return true;
                                    if (node.text.includes(searchText)) {
                                        // Check if this specific text node has the mark
                                        const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                        if (!hasMark) {
                                            // Apply mark to this text node
                                            tr.addMark(pos, pos + node.nodeSize, state.schema.marks.textStyle.create({
                                                fontSize
                                            }));
                                            hasChanges = true;
                                            found = true;
                                        }
                                        return false // Stop searching
                                        ;
                                    }
                                    return true;
                                });
                            }
                        }
                    }
                    // Apply transaction if we made changes
                    if (hasChanges) {
                        editor.view.dispatch(tr);
                    }
                }
                // THIRD PASS: Aggressively handle table cells from HTML content
                // This ensures table cell font sizes persist even when font size is the only mark
                // Match by text content to find corresponding cells in editor DOM
                if (hasFontSizeInContent) {
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlContent, 'text/html');
                    const tableCellsInHTML = doc.querySelectorAll('td[class*="tiptap-fs-"], th[class*="tiptap-fs-"], td [class*="tiptap-fs-"], th [class*="tiptap-fs-"]');
                    if (tableCellsInHTML.length > 0) {
                        const { state, view } = editor;
                        const { tr } = state;
                        let hasChanges = false;
                        // Get all table cells from the editor DOM
                        const editorDOM = editor.view.dom;
                        const editorTableCells = editorDOM.querySelectorAll('td, th');
                        // Match HTML table cells with editor DOM table cells by text content
                        for (const htmlCell of Array.from(tableCellsInHTML)){
                            const htmlCellEl = htmlCell;
                            // Get font size from HTML cell
                            let fontSize = null;
                            const cellClassName = htmlCellEl.getAttribute("class") || "";
                            let match = cellClassName.match(/\btiptap-fs-(\d+)\b/);
                            if (match?.[1]) {
                                fontSize = match[1];
                            } else {
                                const childWithFontSize = htmlCellEl.querySelector('[class*="tiptap-fs-"]');
                                if (childWithFontSize) {
                                    const childClassName = childWithFontSize.getAttribute("class") || "";
                                    match = childClassName.match(/\btiptap-fs-(\d+)\b/);
                                    if (match?.[1]) {
                                        fontSize = match[1];
                                    }
                                }
                            }
                            if (!fontSize) continue;
                            const htmlCellText = htmlCellEl.textContent?.trim() || "";
                            if (!htmlCellText) continue;
                            // Find matching editor cell by text content
                            for (const editorCell of Array.from(editorTableCells)){
                                const editorCellEl = editorCell;
                                const editorCellText = editorCellEl.textContent?.trim() || "";
                                // Match if texts are similar (allowing for whitespace differences)
                                if (htmlCellText === editorCellText || htmlCellText.substring(0, Math.min(30, htmlCellText.length)) === editorCellText.substring(0, Math.min(30, editorCellText.length))) {
                                    // Use TreeWalker to find all text nodes in the editor table cell
                                    const walker = document.createTreeWalker(editorCellEl, NodeFilter.SHOW_TEXT, null);
                                    let textNode;
                                    while(textNode = walker.nextNode()){
                                        if (textNode.textContent && textNode.textContent.trim()) {
                                            try {
                                                const startPos = view.posAtDOM(textNode, 0);
                                                const endPos = view.posAtDOM(textNode, textNode.textContent.length);
                                                if (startPos !== null && endPos !== null && endPos > startPos) {
                                                    // Use nodesBetween to apply marks to ALL text nodes in this range
                                                    // This is the same aggressive approach that works for regular text
                                                    state.doc.nodesBetween(startPos, endPos, (node, pos)=>{
                                                        if (node.isText) {
                                                            const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                                            if (!hasMark) {
                                                                // Apply mark to each text node individually
                                                                // This works even when font size is the ONLY mark
                                                                tr.addMark(pos, pos + node.nodeSize, state.schema.marks.textStyle.create({
                                                                    fontSize
                                                                }));
                                                                hasChanges = true;
                                                            }
                                                        }
                                                        return true;
                                                    });
                                                }
                                            } catch (e) {
                                            // Continue to next text node
                                            }
                                        }
                                    }
                                    break; // Found match, move to next HTML cell
                                }
                            }
                        }
                        if (hasChanges) {
                            editor.view.dispatch(tr);
                        }
                    }
                }
                // FOURTH PASS: If HTML has font size classes but DOM doesn't show them,
                // parse the HTML directly and apply marks
                if (hasFontSizeInContent && elementsWithFontSize.length === 0) {
                    // Parse HTML to find font size classes and apply them
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlContent, 'text/html');
                    const htmlElementsWithFontSize = doc.querySelectorAll('[class*="tiptap-fs-"]');
                    if (htmlElementsWithFontSize.length > 0) {
                        const { state, view } = editor;
                        const { tr } = state;
                        let hasChanges = false;
                        // For each element in the parsed HTML, find corresponding text in editor
                        for (const htmlEl of Array.from(htmlElementsWithFontSize)){
                            const el = htmlEl;
                            const className = el.getAttribute("class") || "";
                            const match = className.match(/\btiptap-fs-(\d+)\b/);
                            if (!match?.[1]) continue;
                            const fontSize = match[1];
                            const text = el.textContent || "";
                            if (!text.trim()) continue;
                            // Search for this text in the editor document
                            const searchText = text.trim().substring(0, Math.min(100, text.length));
                            if (searchText) {
                                state.doc.descendants((node, pos)=>{
                                    if (!node.isText || !node.text) return true;
                                    if (node.text.includes(searchText)) {
                                        // Check if this text node has the font size mark
                                        const hasMark = node.marks.some((m)=>m.type.name === 'textStyle' && m.attrs.fontSize === fontSize);
                                        if (!hasMark) {
                                            // Apply font size mark
                                            tr.addMark(pos, pos + node.nodeSize, state.schema.marks.textStyle.create({
                                                fontSize
                                            }));
                                            hasChanges = true;
                                        }
                                        return false // Stop after first match
                                        ;
                                    }
                                    return true;
                                });
                            }
                        }
                        if (hasChanges) {
                            editor.view.dispatch(tr);
                        }
                    }
                }
                isUpdatingRef.current = false;
            }, 200); // Give TipTap time to finish parsing
            setTimeout(()=>{
                isUpdatingRef.current = false;
            }, 100);
        }
    }, [
        content,
        editor
    ]);
    if (!editor) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("border rounded-lg border-border dark:border-gray-700 bg-card dark:bg-gray-800", className),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "text-muted-foreground dark:text-gray-400",
                children: placeholder
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx",
                lineNumber: 1047,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx",
            lineNumber: 1046,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: `
          /* Prevent scrollbars and auto-size to content */
          .ProseMirror {
            overflow: visible !important;
            height: auto !important;
            min-height: auto !important;
            max-height: none !important;
          }
          /* TextStyle helpers (font family / size) */
          .ProseMirror .tiptap-ff-arial { font-family: Arial, sans-serif; }
          .ProseMirror .tiptap-ff-times-new-roman { font-family: "Times New Roman", Times, serif; }
          .ProseMirror .tiptap-ff-courier-new { font-family: "Courier New", Courier, monospace; }
          .ProseMirror .tiptap-ff-georgia { font-family: Georgia, serif; }
          .ProseMirror .tiptap-ff-verdana { font-family: Verdana, Geneva, sans-serif; }
          .ProseMirror .tiptap-ff-helvetica { font-family: Helvetica, Arial, sans-serif; }
          .ProseMirror .tiptap-ff-comic-sans-ms { font-family: "Comic Sans MS", "Comic Sans", cursive; }
          .ProseMirror .tiptap-ff-trebuchet-ms { font-family: "Trebuchet MS", Helvetica, sans-serif; }

          .ProseMirror .tiptap-fs-8 { font-size: 8px; }
          .ProseMirror .tiptap-fs-9 { font-size: 9px; }
          .ProseMirror .tiptap-fs-10 { font-size: 10px; }
          .ProseMirror .tiptap-fs-11 { font-size: 11px; }
          .ProseMirror .tiptap-fs-12 { font-size: 12px; }
          .ProseMirror .tiptap-fs-14 { font-size: 14px; }
          .ProseMirror .tiptap-fs-16 { font-size: 16px; }
          .ProseMirror .tiptap-fs-18 { font-size: 18px; }
          .ProseMirror .tiptap-fs-20 { font-size: 20px; }
          .ProseMirror .tiptap-fs-24 { font-size: 24px; }
          .ProseMirror .tiptap-fs-28 { font-size: 28px; }
          .ProseMirror .tiptap-fs-32 { font-size: 32px; }
          .ProseMirror .tiptap-fs-36 { font-size: 36px; }
          .ProseMirror .tiptap-fs-48 { font-size: 48px; }
          .ProseMirror .tiptap-fs-72 { font-size: 72px; }

          /* Paragraph hover */
          .ProseMirror p:hover {
            background-color: hsl(var(--muted) / 0.3);
            border-radius: 4px;
            transition: background-color 0.2s ease;
          }

          /* Heading hover */
          .ProseMirror h1:hover,
          .ProseMirror h2:hover,
          .ProseMirror h3:hover,
          .ProseMirror h4:hover,
          .ProseMirror h5:hover,
          .ProseMirror h6:hover {
            background-color: hsl(var(--muted) / 0.3);
            border-radius: 4px;
            transition: background-color 0.2s ease;
          }

          /* List styles - ensure bullets and numbers are visible */
          .ProseMirror ul {
            list-style-type: disc !important;
            list-style-position: outside !important;
            padding-left: 1.5rem !important;
            margin: 0.5rem 0 !important;
          }
          .ProseMirror ol {
            list-style-type: decimal !important;
            list-style-position: outside !important;
            padding-left: 1.5rem !important;
            margin: 0.5rem 0 !important;
          }
          .ProseMirror li {
            display: list-item !important;
            margin-top: 0.125rem !important;
            margin-bottom: 0.125rem !important;
            padding-left: 0 !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
          }
          /* Remove block display from <p> and <div> inside <li> */
          .ProseMirror li > p,
          .ProseMirror li > div {
            display: inline !important;
            margin: 0 !important;
            padding: 0 !important;
            line-height: inherit !important;
          }
          /* Nested lists - all levels */
          .ProseMirror ul ul,
          .ProseMirror ol ol,
          .ProseMirror li ul,
          .ProseMirror li ol,
          .ProseMirror ul ol,
          .ProseMirror ol ul {
            margin-top: 0 !important;
            margin-bottom: 0 !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            padding-left: 1.5rem !important;
          }
          /* Second level nested lists */
          .ProseMirror ul ul,
          .ProseMirror ol ol {
            list-style-type: circle !important;
          }
          .ProseMirror ol ol {
            list-style-type: lower-alpha !important;
          }
          /* Third level nested lists */
          .ProseMirror ul ul ul {
            list-style-type: square !important;
          }
          .ProseMirror ol ol ol {
            list-style-type: lower-roman !important;
          }
          /* Fourth level and beyond */
          .ProseMirror ul ul ul ul,
          .ProseMirror ol ol ol ol,
          .ProseMirror li ul ul,
          .ProseMirror li ol ol {
            margin-top: 0 !important;
            margin-bottom: 0 !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
          }

          /* List hover */
          .ProseMirror ul:hover,
          .ProseMirror ol:hover {
            background-color: hsl(var(--muted) / 0.2);
            border-radius: 4px;
            transition: background-color 0.2s ease;
          }
          .ProseMirror li:hover {
            background-color: hsl(var(--muted) / 0.3);
            border-radius: 4px;
            transition: background-color 0.2s ease;
          }

          /* Link hover */
          .ProseMirror a:hover {
            background-color: hsl(var(--primary) / 0.1);
            border-radius: 2px;
            transition: background-color 0.2s ease;
          }

          /* Image hover */
          .ProseMirror img:hover {
            opacity: 0.9;
            transform: scale(1.02);
            transition: opacity 0.2s ease, transform 0.2s ease;
            box-shadow: 0 4px 12px hsl(var(--foreground) / 0.1);
          }

          /* Code block hover */
          .ProseMirror pre:hover,
          .ProseMirror code:hover {
            background-color: hsl(var(--muted) / 0.5);
            transition: background-color 0.2s ease;
          }

          /* Blockquote hover */
          .ProseMirror blockquote:hover {
            background-color: hsl(var(--muted) / 0.3);
            border-left-color: hsl(var(--primary));
            transition: background-color 0.2s ease, border-left-color 0.2s ease;
          }

          /* Horizontal rule hover */
          .ProseMirror hr:hover {
            border-color: hsl(var(--primary));
            transition: border-color 0.2s ease;
          }

          /* Table styles */
          .ProseMirror table {
            table-layout: fixed;
            width: 100%;
            border-collapse: collapse !important;
            border-spacing: 0 !important;
            border: 2px solid #000000 !important;
            margin: 16px 0;
            background-color: hsl(var(--background));
            transition: box-shadow 0.2s ease;
            display: table !important;
          }
          .ProseMirror table:hover {
            box-shadow: 0 2px 8px hsl(var(--foreground) / 0.1);
          }
          .ProseMirror table tr {
            border: 1px solid #000000 !important;
          }
          .ProseMirror table th,
          .ProseMirror table td {
            border: 1px solid #000000 !important;
            border-top: 1px solid #000000 !important;
            border-left: 1px solid #000000 !important;
            border-right: 1px solid #000000 !important;
            border-bottom: 1px solid #000000 !important;
            padding: 8px 12px !important;
            vertical-align: top;
            min-width: 100px !important;
            min-height: 40px !important;
            position: relative;
            cursor: cell;
            background-color: hsl(var(--background));
            display: table-cell !important;
            transition: background-color 0.2s ease;
          }
          .ProseMirror table th {
            border-bottom: 2px solid #000000 !important;
            background-color: hsl(var(--muted)) !important;
            font-weight: 600;
          }
          .ProseMirror table th p,
          .ProseMirror table td p {
            margin: 0;
            min-height: 1.5em;
          }
          /* Ensure empty cells are visible */
          .ProseMirror table th:empty,
          .ProseMirror table td:empty {
            min-height: 40px;
          }
          .ProseMirror table th:empty::before,
          .ProseMirror table td:empty::before {
            content: '\\u00A0';
            display: inline-block;
            width: 1px;
            color: transparent;
          }
          .ProseMirror table th p:empty::before,
          .ProseMirror table td p:empty::before {
            content: '\\u00A0';
            display: inline-block;
            min-height: 1.5em;
            width: 1px;
            color: transparent;
          }
          .ProseMirror table th:focus,
          .ProseMirror table td:focus {
            outline: 2px solid hsl(var(--primary));
            outline-offset: -2px;
            background-color: hsl(var(--muted) / 0.3) !important;
          }
          .ProseMirror table th:hover,
          .ProseMirror table td:hover {
            background-color: hsl(var(--muted) / 0.5);
          }
          .ProseMirror .column-resize-handle {
            position: absolute;
            right: -2px;
            top: 0;
            bottom: 0;
            width: 4px;
            background: hsl(var(--primary));
            opacity: 0;
            transition: opacity 0.2s ease;
          }
          .ProseMirror .column-resize-handle:hover,
          .ProseMirror .column-resize-handle:active,
          .ProseMirror th:hover .column-resize-handle,
          .ProseMirror td:hover .column-resize-handle {
            opacity: 0.6;
          }

          /* Strong/Bold hover */
          .ProseMirror strong:hover,
          .ProseMirror b:hover {
            background-color: hsl(var(--primary) / 0.1);
            border-radius: 2px;
            transition: background-color 0.2s ease;
          }

          /* Emphasis/Italic hover */
          .ProseMirror em:hover,
          .ProseMirror i:hover {
            background-color: hsl(var(--primary) / 0.1);
            border-radius: 2px;
            transition: background-color 0.2s ease;
          }

          /* Underline hover */
          .ProseMirror u:hover {
            background-color: hsl(var(--primary) / 0.1);
            border-radius: 2px;
            transition: background-color 0.2s ease;
          }

          /* Strikethrough hover */
          .ProseMirror s:hover,
          .ProseMirror del:hover {
            background-color: hsl(var(--muted) / 0.3);
            border-radius: 2px;
            transition: background-color 0.2s ease;
          }

          /* Highlight hover */
          .ProseMirror mark:hover {
            background-color: hsl(var(--highlight) / 0.8);
            transition: background-color 0.2s ease;
          }
        `
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx",
                lineNumber: 1054,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("border rounded-lg focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100", !editable && "bg-muted/50 dark:bg-gray-800/50"),
                style: {
                    overflow: 'visible',
                    height: 'auto',
                    minHeight: 'auto'
                },
                onClick: (e)=>{
                    if (editable) {
                        e.stopPropagation();
                        editor.commands.focus();
                        // Notify parent that this editor is now active
                        if (editorRef) {
                            editorRef(editor);
                        }
                    }
                },
                onFocus: (e)=>{
                    if (editable && editorRef) {
                        editorRef(editor);
                    }
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__["EditorContent"], {
                    editor: editor,
                    className: "prose prose-sm dark:prose-invert max-w-none  [&_p]:text-foreground dark:[&_p]:text-gray-100  [&_h1]:text-foreground dark:[&_h1]:text-gray-100 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-center [&_h1]:mt-6 [&_h1]:mb-4 [&_h2]:text-foreground dark:[&_h2]:text-gray-100 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-center [&_h2]:mt-5 [&_h2]:mb-3 [&_h3]:text-foreground dark:[&_h3]:text-gray-100 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-center [&_h3]:mt-4 [&_h3]:mb-2 [&_h4]:text-foreground dark:[&_h4]:text-gray-100 [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-center [&_h4]:mt-3 [&_h4]:mb-2 [&_h5]:text-foreground dark:[&_h5]:text-gray-100 [&_h5]:text-base [&_h5]:font-bold [&_h5]:text-center [&_h5]:mt-2 [&_h5]:mb-1 [&_h6]:text-foreground dark:[&_h6]:text-gray-100 [&_h6]:text-sm [&_h6]:font-bold [&_h6]:text-center [&_h6]:mt-2 [&_h6]:mb-1 [&_ul]:text-foreground dark:[&_ul]:text-gray-100 [&_ul]:list-disc [&_ul]:list-outside [&_ul]:ml-6 [&_ul]:pl-0 [&_ol]:text-foreground dark:[&_ol]:text-gray-100 [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:ml-6 [&_ol]:pl-0 [&_li]:text-foreground dark:[&_li]:text-gray-100 [&_li]:ml-0 [&_li]:pl-0"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx",
                    lineNumber: 1376,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx",
                lineNumber: 1354,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>UnifiedToolbar
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/select.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/popover.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bold.js [ssr] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/italic.js [ssr] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/underline.js [ssr] (ecmascript) <export default as Underline>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/strikethrough.js [ssr] (ecmascript) <export default as Strikethrough>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__List$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/list.js [ssr] (ecmascript) <export default as List>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$ordered$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListOrdered$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/list-ordered.js [ssr] (ecmascript) <export default as ListOrdered>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$1$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading1$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heading-1.js [ssr] (ecmascript) <export default as Heading1>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heading-2.js [ssr] (ecmascript) <export default as Heading2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$3$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading3$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heading-3.js [ssr] (ecmascript) <export default as Heading3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$4$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading4$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heading-4.js [ssr] (ecmascript) <export default as Heading4>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/align-left.js [ssr] (ecmascript) <export default as AlignLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$center$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignCenter$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/align-center.js [ssr] (ecmascript) <export default as AlignCenter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/align-right.js [ssr] (ecmascript) <export default as AlignRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/image.js [ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/link.js [ssr] (ecmascript) <export default as Link>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/table.js [ssr] (ecmascript) <export default as Table>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/code.js [ssr] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/undo.js [ssr] (ecmascript) <export default as Undo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$redo$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Redo$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/redo.js [ssr] (ecmascript) <export default as Redo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-square.js [ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/palette.js [ssr] (ecmascript) <export default as Palette>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/highlighter.js [ssr] (ecmascript) <export default as Highlighter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-up.js [ssr] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-down.js [ssr] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-right.js [ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trash-2.js [ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$split$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Split$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/split.js [ssr] (ecmascript) <export default as Split>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$columns$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Columns$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/columns-2.js [ssr] (ecmascript) <export default as Columns>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rows$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Rows$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/rows-2.js [ssr] (ecmascript) <export default as Rows>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
const FONT_SIZES = [
    {
        value: "8",
        label: "8"
    },
    {
        value: "9",
        label: "9"
    },
    {
        value: "10",
        label: "10"
    },
    {
        value: "11",
        label: "11"
    },
    {
        value: "12",
        label: "12"
    },
    {
        value: "14",
        label: "14"
    },
    {
        value: "16",
        label: "16"
    },
    {
        value: "18",
        label: "18"
    },
    {
        value: "20",
        label: "20"
    },
    {
        value: "24",
        label: "24"
    },
    {
        value: "28",
        label: "28"
    },
    {
        value: "32",
        label: "32"
    },
    {
        value: "36",
        label: "36"
    },
    {
        value: "48",
        label: "48"
    },
    {
        value: "72",
        label: "72"
    }
];
const FONT_FAMILIES = [
    {
        value: "Arial",
        label: "Arial"
    },
    {
        value: "Times New Roman",
        label: "Times New Roman"
    },
    {
        value: "Courier New",
        label: "Courier New"
    },
    {
        value: "Georgia",
        label: "Georgia"
    },
    {
        value: "Verdana",
        label: "Verdana"
    },
    {
        value: "Helvetica",
        label: "Helvetica"
    },
    {
        value: "Comic Sans MS",
        label: "Comic Sans MS"
    },
    {
        value: "Trebuchet MS",
        label: "Trebuchet MS"
    }
];
const TEXT_COLORS = [
    "#000000",
    "#FFFFFF",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#800000",
    "#008000",
    "#000080",
    "#808000",
    "#800080",
    "#008080",
    "#C0C0C0",
    "#808080",
    "#FFA500",
    "#FFC0CB",
    "#A52A2A",
    "#8B4513",
    "#2F4F4F",
    "#708090",
    "#B0C4DE",
    "#4682B4"
];
const HIGHLIGHT_COLORS = [
    "#FFFF00",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FF00FF",
    "#00FFFF",
    "#FFA500",
    "#FFC0CB",
    "#C0C0C0",
    "#808080",
    "#800000",
    "#008000",
    "#000080",
    "#808000",
    "#800080",
    "#008080"
];
function UnifiedToolbar({ editor, activeSection, onInsertImage, onInsertLink, onInsertTable, onAddTextBlock, onAddPerAnswerExplanations, canAddPerAnswerExplanations = false, className }) {
    const [textColorOpen, setTextColorOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [highlightColorOpen, setHighlightColorOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [isInTable, setIsInTable] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [editorUpdateKey, setEditorUpdateKey] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    // Update isInTable state when editor state changes (e.g., when table is clicked)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!editor) {
            setIsInTable(false);
            return;
        }
        const updateTableState = ()=>{
            try {
                // Check if editor and view are available before accessing
                if (editor && editor.view) {
                    const inTable = editor.isActive("table") || editor.isActive("tableCell") || editor.isActive("tableHeader");
                    setIsInTable(inTable);
                } else {
                    setIsInTable(false);
                }
            } catch (error) {
                setIsInTable(false);
            }
        };
        // Initial check - only if editor view is available
        try {
            if (editor.view) {
                updateTableState();
            } else {
                setIsInTable(false);
            }
        } catch (error) {
            setIsInTable(false);
        }
        // Listen to editor updates (selection changes, focus changes, etc.)
        // Only add listeners if editor is properly initialized
        const handleEditorUpdate = ()=>{
            updateTableState();
            // Force re-render of Select components when editor updates
            setEditorUpdateKey((prev)=>prev + 1);
        };
        try {
            if (editor.view) {
                editor.on("selectionUpdate", handleEditorUpdate);
                editor.on("focus", handleEditorUpdate);
                editor.on("blur", handleEditorUpdate);
                editor.on("update", handleEditorUpdate);
                editor.on("transaction", handleEditorUpdate);
            }
        } catch (error) {
            // Editor not ready yet, skip listeners
            console.warn("Editor not ready for event listeners:", error);
        }
        // Also listen to DOM click events for immediate response
        const handleClick = ()=>{
            // Use requestAnimationFrame to ensure the editor state has updated
            requestAnimationFrame(()=>{
                // Check again before updating state
                if (editor && editor.view) {
                    updateTableState();
                }
            });
        };
        // Safely access editor DOM element
        let editorElement = null;
        try {
            if (editor && editor.view && editor.view.dom) {
                editorElement = editor.view.dom;
            }
        } catch (error) {
            // Editor view not available yet
            console.warn("Editor view not available for DOM event listeners:", error);
        }
        if (editorElement) {
            editorElement.addEventListener("click", handleClick, true);
            editorElement.addEventListener("mousedown", handleClick, true);
        }
        return ()=>{
            if (editor) {
                editor.off("selectionUpdate", handleEditorUpdate);
                editor.off("focus", handleEditorUpdate);
                editor.off("blur", handleEditorUpdate);
                editor.off("update", handleEditorUpdate);
                editor.off("transaction", handleEditorUpdate);
            }
            if (editorElement) {
                editorElement.removeEventListener("click", handleClick, true);
                editorElement.removeEventListener("mousedown", handleClick, true);
            }
        };
    }, [
        editor
    ]);
    // Helper function to safely check if editor command is available
    const canExecuteCommand = (command)=>{
        if (!editor || !editor.view) return false;
        try {
            return command();
        } catch (error) {
            return false;
        }
    };
    // Helper function to safely execute editor command
    const executeCommand = (command)=>{
        if (!editor || !editor.view) return;
        try {
            command();
        } catch (error) {
            console.warn("Editor command failed:", error);
        }
    };
    // Always show toolbar, even if no editor is focused yet
    // The toolbar will be functional once an editor is selected
    if (!editor || !editor.view) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center justify-center p-4 border-b bg-muted/30 dark:bg-gray-800/30", className),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground dark:text-gray-300",
                children: "Click on any section to start editing"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 241,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
            lineNumber: 240,
            columnNumber: 7
        }, this);
    }
    const getCurrentFontSize = ()=>{
        try {
            // First, try to get from textStyle mark
            const attrs = editor.getAttributes("textStyle");
            const fontSize = attrs?.fontSize;
            if (fontSize) {
                // Handle both string and number types
                const sizeValue = typeof fontSize === "string" ? fontSize.replace("px", "").trim() : String(fontSize).replace("px", "").trim();
                // Check if the size exists in FONT_SIZES, if not return default
                const exists = FONT_SIZES.some((size)=>size.value === sizeValue);
                if (exists) {
                    return sizeValue;
                }
            }
            // FALLBACK: If textStyle doesn't have fontSize, check the DOM directly
            // This handles cases where font size is the only mark and TipTap didn't create textStyle
            try {
                const selection = editor.state.selection;
                const { $from } = selection;
                // Get the node at the cursor
                const node = $from.node();
                if (node && node.marks) {
                    // Check all marks for font size
                    for (const mark of node.marks){
                        if (mark.type.name === 'textStyle' && mark.attrs.fontSize) {
                            const sizeValue = String(mark.attrs.fontSize).replace("px", "").trim();
                            const exists = FONT_SIZES.some((size)=>size.value === sizeValue);
                            if (exists) {
                                return sizeValue;
                            }
                        }
                    }
                }
                // Also check the DOM element at cursor position
                const domAtPos = editor.view.domAtPos($from.pos);
                if (domAtPos && domAtPos.node) {
                    let current = domAtPos.node;
                    let depth = 0;
                    while(current && depth < 5){
                        if (current.nodeType === Node.ELEMENT_NODE) {
                            const el = current;
                            const className = el.getAttribute("class") || "";
                            const match = className.match(/\btiptap-fs-(\d+)\b/);
                            if (match?.[1]) {
                                const sizeValue = match[1];
                                const exists = FONT_SIZES.some((size)=>size.value === sizeValue);
                                if (exists) {
                                    return sizeValue;
                                }
                            }
                        }
                        current = current.parentNode;
                        depth++;
                    }
                }
            } catch (e) {
            // Ignore DOM errors
            }
        } catch (error) {
        // Ignore
        }
        return "12";
    };
    const getCurrentFontFamily = ()=>{
        try {
            const fontFamily = editor.getAttributes("textStyle").fontFamily;
            if (fontFamily) {
                // Remove quotes and check if it exists in FONT_FAMILIES
                const cleanFamily = fontFamily.replace(/['"]+/g, "").trim();
                const exists = FONT_FAMILIES.some((font)=>font.value === cleanFamily);
                return exists ? cleanFamily : "Arial";
            }
        } catch (error) {
        // Ignore
        }
        return "Arial";
    };
    const getCurrentTextColor = ()=>{
        try {
            const color = editor.getAttributes("textStyle").color;
            return color || "#000000";
        } catch (error) {
            return "#000000";
        }
    };
    const getCurrentHighlightColor = ()=>{
        try {
            const highlight = editor.getAttributes("highlight");
            return highlight?.color || "#FFFF00";
        } catch (error) {
            return "#FFFF00";
        }
    };
    // Get table cell attributes
    const getCellTextAlign = ()=>{
        if (isInTable) {
            try {
                return editor.getAttributes("tableCell").textAlign || "left";
            } catch (error) {
                return "left";
            }
        }
        return null;
    };
    const getCellBackgroundColor = ()=>{
        if (isInTable) {
            try {
                return editor.getAttributes("tableCell").backgroundColor || null;
            } catch (error) {
                return null;
            }
        }
        return null;
    };
    const getCellBorderColor = ()=>{
        if (isInTable) {
            try {
                return editor.getAttributes("tableCell").borderColor || null;
            } catch (error) {
                return null;
            }
        }
        return null;
    };
    const TABLE_COLORS = [
        "",
        "#f97316",
        "#facc15",
        "#34d399",
        "#38bdf8",
        "#a855f7",
        "#ef4444",
        "#94a3b8"
    ];
    const setFontSize = (size)=>{
        executeCommand(()=>{
            // The extension expects just the number, it will add "px"
            // Make sure we're setting it correctly
            const sizeValue = size.replace("px", "").trim();
            editor.chain().focus().setFontSize(sizeValue).run();
            // Force update to ensure the Select shows the new value
            // The editor update event should trigger a re-render
            return true;
        });
    };
    const setFontFamily = (family)=>{
        executeCommand(()=>{
            // Set the font family directly
            editor.chain().focus().setFontFamily(family).run();
            return true;
        });
    };
    const setTextColor = (color)=>{
        executeCommand(()=>{
            const chain = editor.chain().focus();
            // When inside a table, also set cell attribute so plain cell text (e.g. first column)
            // reliably renders with the chosen color in preview/HTML output.
            if (isInTable) {
                // Apply to both cell and header, whichever is active
                try {
                    chain.setCellAttribute("textColor", color);
                } catch  {}
            }
            return chain.setColor(color).run();
        });
        setTextColorOpen(false);
    };
    const setHighlightColor = (color)=>{
        executeCommand(()=>{
            // Check if highlight is already active
            const isHighlighted = editor.isActive("highlight");
            const currentHighlight = editor.getAttributes("highlight");
            // If clicking the same color, remove the highlight
            if (isHighlighted && currentHighlight?.color === color) {
                editor.chain().focus().unsetHighlight().run();
            } else {
                // For multicolor highlights, toggleHighlight with a color will set or change the color
                // If there's already a highlight, we need to unset it first, then apply the new color
                if (isHighlighted) {
                    // Unset the current highlight, then apply the new color
                    editor.chain().focus().unsetHighlight().toggleHighlight({
                        color
                    }).run();
                } else {
                    // Apply new highlight color
                    editor.chain().focus().toggleHighlight({
                        color
                    }).run();
                }
            }
            return true;
        });
        setHighlightColorOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("flex flex-wrap items-center gap-1 p-3 border-b bg-background dark:bg-gray-800 text-foreground dark:text-gray-100 shadow-sm", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().undo().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().undo().run()),
                title: "Undo",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo$3e$__["Undo"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 459,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 451,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().redo().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().redo().run()),
                title: "Redo",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$redo$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Redo$3e$__["Redo"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 469,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 461,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 472,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleBold().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().toggleBold().run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("bold");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Bold",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 490,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 475,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleItalic().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().toggleItalic().run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("italic");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Italic",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 507,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 492,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleUnderline().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().toggleUnderline().run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("underline");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Underline",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 524,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 509,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleStrike().run()),
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().toggleStrike().run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("strike");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Strikethrough",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__["Strikethrough"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 541,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 526,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 544,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                value: getCurrentFontSize(),
                onValueChange: setFontSize,
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().setFontSize("12").run()),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                        className: "w-20 h-8 text-xs bg-card dark:bg-gray-800 text-foreground dark:text-gray-100 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                            placeholder: "Size"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 554,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 553,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                        className: "bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: FONT_SIZES.map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                value: size.value,
                                className: "text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700",
                                children: size.label
                            }, size.value, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 558,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 556,
                        columnNumber: 9
                    }, this)
                ]
            }, `font-size-${editorUpdateKey}`, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 547,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                value: getCurrentFontFamily(),
                onValueChange: setFontFamily,
                disabled: !canExecuteCommand(()=>editor.can().chain().focus().setFontFamily("Arial").run()),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                        className: "w-40 h-8 text-xs bg-card dark:bg-gray-800 text-foreground dark:text-gray-100 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                            placeholder: "Font"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 573,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 572,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                        className: "bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: FONT_FAMILIES.map((font)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                value: font.value,
                                className: "text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700",
                                children: font.label
                            }, font.value, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 577,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 575,
                        columnNumber: 9
                    }, this)
                ]
            }, `font-family-${editorUpdateKey}`, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 566,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 584,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Popover"], {
                open: textColorOpen,
                onOpenChange: setTextColorOpen,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverTrigger"], {
                        asChild: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "ghost",
                            size: "sm",
                            className: "h-8",
                            title: "Text Color",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__["Palette"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 596,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "w-4 h-4 rounded border border-border ml-1",
                                    style: {
                                        backgroundColor: getCurrentTextColor()
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 597,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 589,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 588,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverContent"], {
                        className: "w-64 p-2 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-8 gap-1",
                            children: TEXT_COLORS.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "w-6 h-6 rounded border border-border dark:border-gray-600 hover:scale-110 transition-transform",
                                    style: {
                                        backgroundColor: color
                                    },
                                    onClick: ()=>setTextColor(color),
                                    title: color
                                }, color, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 606,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 604,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 603,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 587,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Popover"], {
                open: highlightColorOpen,
                onOpenChange: setHighlightColorOpen,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverTrigger"], {
                        asChild: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "ghost",
                            size: "sm",
                            className: "h-8",
                            title: "Highlight",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__["Highlighter"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 629,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "w-4 h-4 rounded border border-border ml-1",
                                    style: {
                                        backgroundColor: getCurrentHighlightColor()
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 630,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 622,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 621,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverContent"], {
                        className: "w-64 p-2 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "w-full px-2 py-1.5 text-sm rounded border border-border dark:border-gray-600 hover:bg-muted dark:hover:bg-gray-700 transition-colors text-left text-foreground dark:text-gray-100",
                                    onClick: ()=>{
                                        executeCommand(()=>{
                                            editor.chain().focus().unsetHighlight().run();
                                            return true;
                                        });
                                        setHighlightColorOpen(false);
                                    },
                                    children: "Remove Highlight"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 639,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-8 gap-1",
                                    children: HIGHLIGHT_COLORS.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "w-6 h-6 rounded border border-border dark:border-gray-600 hover:scale-110 transition-transform",
                                            style: {
                                                backgroundColor: color
                                            },
                                            onClick: ()=>setHighlightColor(color),
                                            title: color
                                        }, color, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                            lineNumber: 655,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 653,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 637,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 636,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 620,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 669,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleHeading({
                            level: 1
                        }).run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("heading", {
                            level: 1
                        });
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Heading 1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$1$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading1$3e$__["Heading1"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 686,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 672,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleHeading({
                            level: 2
                        }).run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("heading", {
                            level: 2
                        });
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Heading 2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__["Heading2"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 702,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 688,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleHeading({
                            level: 3
                        }).run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("heading", {
                            level: 3
                        });
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Heading 3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$3$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading3$3e$__["Heading3"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 718,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 704,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleHeading({
                            level: 4
                        }).run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("heading", {
                            level: 4
                        });
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Heading 4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$4$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading4$3e$__["Heading4"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 734,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 720,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 737,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>{
                    executeCommand(()=>{
                        try {
                            const isInListItem = editor.isActive("listItem");
                            const isInBulletList = editor.isActive("bulletList");
                            const isInOrderedList = editor.isActive("orderedList");
                            // If we're in a list item
                            if (isInListItem) {
                                // If already in a bullet list, just indent (create nested bullet list)
                                if (isInBulletList && editor.can().sinkListItem("listItem")) {
                                    editor.chain().focus().sinkListItem("listItem").run();
                                } else if (isInOrderedList && editor.can().sinkListItem("listItem")) {
                                    // Strategy: Sink the list item first to create a nested structure
                                    // Then wrap the nested content in a bullet list
                                    // This ensures the parent ordered list remains unchanged
                                    // Step 1: Sink to create nested list structure
                                    editor.chain().focus().sinkListItem("listItem").run();
                                    // Step 2: After sinking, we're now in a nested list item
                                    // Check if we can toggle bullet list (should only affect nested level)
                                    // Use a small delay to ensure the sink operation completes
                                    requestAnimationFrame(()=>{
                                        // Now toggle bullet list - this should only affect the nested list
                                        // because after sinking, the selection is in a nested list item
                                        if (editor.isActive("listItem")) {
                                            editor.chain().focus().toggleBulletList().run();
                                        }
                                    });
                                } else {
                                    editor.chain().focus().toggleBulletList().run();
                                }
                            } else {
                                // Not in a list item, normal toggle
                                editor.chain().focus().toggleBulletList().run();
                            }
                        } catch (error) {
                            // Fallback to normal toggle
                            editor.chain().focus().toggleBulletList().run();
                        }
                        return true;
                    });
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("bulletList");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Bullet List (In list item: creates nested bullet list without converting parent)",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__List$3e$__["List"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 801,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 740,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>{
                    executeCommand(()=>{
                        try {
                            const isInListItem = editor.isActive("listItem");
                            const isInBulletList = editor.isActive("bulletList");
                            const isInOrderedList = editor.isActive("orderedList");
                            // If we're in a list item
                            if (isInListItem) {
                                // If already in an ordered list, just indent (create nested ordered list)
                                if (isInOrderedList && editor.can().sinkListItem("listItem")) {
                                    editor.chain().focus().sinkListItem("listItem").run();
                                } else if (isInBulletList && editor.can().sinkListItem("listItem")) {
                                    // Strategy: Sink the list item first to create a nested structure
                                    // Then wrap the nested content in an ordered list
                                    // This ensures the parent bullet list remains unchanged
                                    // Step 1: Sink to create nested list structure
                                    editor.chain().focus().sinkListItem("listItem").run();
                                    // Step 2: After sinking, we're now in a nested list item
                                    // Toggle ordered list - this should only affect the nested level
                                    requestAnimationFrame(()=>{
                                        // Now toggle ordered list - this should only affect the nested list
                                        // because after sinking, the selection is in a nested list item
                                        if (editor.isActive("listItem")) {
                                            editor.chain().focus().toggleOrderedList().run();
                                        }
                                    });
                                } else {
                                    editor.chain().focus().toggleOrderedList().run();
                                }
                            } else {
                                // Not in a list item, normal toggle
                                editor.chain().focus().toggleOrderedList().run();
                            }
                        } catch (error) {
                            // Fallback to normal toggle
                            editor.chain().focus().toggleOrderedList().run();
                        }
                        return true;
                    });
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("orderedList");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Numbered List (In list item: creates nested numbered list without converting parent)",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$ordered$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListOrdered$3e$__["ListOrdered"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 863,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 803,
                columnNumber: 7
            }, this),
            (()=>{
                try {
                    const isInList = editor.isActive("bulletList") || editor.isActive("orderedList");
                    if (!isInList) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "ghost",
                                size: "sm",
                                onClick: ()=>executeCommand(()=>editor.chain().focus().sinkListItem("listItem").run()),
                                title: "Indent List Item (Create Nested List) - Keyboard: Tab",
                                disabled: !editor.can().sinkListItem("listItem"),
                                className: "opacity-60 hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 883,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 874,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "ghost",
                                size: "sm",
                                onClick: ()=>executeCommand(()=>editor.chain().focus().liftListItem("listItem").run()),
                                title: "Outdent List Item (Move to Parent List) - Keyboard: Shift+Tab",
                                disabled: !editor.can().liftListItem("listItem"),
                                className: "opacity-60 hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 894,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 885,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true);
                } catch  {
                    return null;
                }
            })(),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 903,
                columnNumber: 7
            }, this),
            isInTable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "left").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(getCellTextAlign() === "left" && "bg-muted dark:bg-gray-700"),
                        title: "Align Left",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignLeft$3e$__["AlignLeft"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 916,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 908,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "center").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(getCellTextAlign() === "center" && "bg-muted dark:bg-gray-700"),
                        title: "Align Center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$center$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignCenter$3e$__["AlignCenter"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 926,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 918,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "right").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(getCellTextAlign() === "right" && "bg-muted dark:bg-gray-700"),
                        title: "Align Right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignRight$3e$__["AlignRight"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 936,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 928,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setTextAlign("left").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                            try {
                                return editor.isActive({
                                    textAlign: "left"
                                });
                            } catch  {
                                return false;
                            }
                        })() && "bg-muted dark:bg-gray-700"),
                        title: "Align Left",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignLeft$3e$__["AlignLeft"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 955,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 941,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setTextAlign("center").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                            try {
                                return editor.isActive({
                                    textAlign: "center"
                                });
                            } catch  {
                                return false;
                            }
                        })() && "bg-muted dark:bg-gray-700"),
                        title: "Align Center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$center$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignCenter$3e$__["AlignCenter"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 971,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 957,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().setTextAlign("right").run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                            try {
                                return editor.isActive({
                                    textAlign: "right"
                                });
                            } catch  {
                                return false;
                            }
                        })() && "bg-muted dark:bg-gray-700"),
                        title: "Align Right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$align$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlignRight$3e$__["AlignRight"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 987,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 973,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 992,
                columnNumber: 7
            }, this),
            isInTable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 997,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().mergeCells().run()),
                        title: "Merge Cells",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$split$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Split$3e$__["Split"], {
                            className: "h-4 w-4 rotate-90"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1005,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 998,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().splitCell().run()),
                        title: "Split Cell",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$split$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Split$3e$__["Split"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1014,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1007,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().toggleHeaderRow().run()),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                            try {
                                return editor.isActive("tableHeader");
                            } catch  {
                                return false;
                            }
                        })() && "bg-muted dark:bg-gray-700"),
                        title: "Toggle Header Row",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$columns$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Columns$3e$__["Columns"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1030,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1016,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1032,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().addRowBefore().run()),
                        title: "Add Row Above",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1040,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1033,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().addRowAfter().run()),
                        title: "Add Row Below",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1049,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1042,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().addColumnBefore().run()),
                        title: "Add Column Left",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1058,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1051,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().addColumnAfter().run()),
                        title: "Add Column Right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1067,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1060,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().deleteRow().run()),
                        title: "Delete Row",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rows$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Rows$3e$__["Rows"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1076,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1069,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().deleteColumn().run()),
                        title: "Delete Column",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$columns$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Columns$3e$__["Columns"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1085,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1078,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ()=>executeCommand(()=>editor.chain().focus().deleteTable().run()),
                        title: "Delete Table",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                            lineNumber: 1094,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1087,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1096,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Popover"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverTrigger"], {
                                asChild: true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "ghost",
                                    size: "sm",
                                    className: "h-8",
                                    title: "Cell Background Color",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "w-4 h-4 rounded border border-border",
                                        style: {
                                            backgroundColor: getCellBackgroundColor() || "transparent"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                        lineNumber: 1107,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 1100,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1099,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverContent"], {
                                className: "w-48 p-2 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-4 gap-1",
                                    children: TABLE_COLORS.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("w-8 h-8 rounded-sm border border-border dark:border-gray-600 hover:ring-2 hover:ring-primary/40 transition", color ? "" : "relative"),
                                            style: {
                                                backgroundColor: color || "transparent"
                                            },
                                            onClick: ()=>{
                                                executeCommand(()=>editor.chain().focus().setCellAttribute("backgroundColor", color || null).run());
                                            },
                                            children: !color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "absolute inset-0 flex items-center justify-center text-xs text-foreground dark:text-gray-100",
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                                lineNumber: 1128,
                                                columnNumber: 32
                                            }, this)
                                        }, `bg-${color || "none"}`, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                            lineNumber: 1116,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 1114,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1113,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1098,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Popover"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverTrigger"], {
                                asChild: true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "ghost",
                                    size: "sm",
                                    className: "h-8",
                                    title: "Cell Border Color",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "w-4 h-4 rounded border-2",
                                        style: {
                                            borderColor: getCellBorderColor() || "#000000"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                        lineNumber: 1144,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 1137,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1136,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$popover$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PopoverContent"], {
                                className: "w-48 p-2 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-4 gap-1",
                                    children: TABLE_COLORS.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("w-8 h-8 rounded-sm border-2 hover:ring-2 hover:ring-primary/40 transition", color ? "" : "relative"),
                                            style: {
                                                borderColor: color || "#000000",
                                                backgroundColor: color ? color : "transparent"
                                            },
                                            onClick: ()=>{
                                                executeCommand(()=>editor.chain().focus().setCellAttribute("borderColor", color || null).run());
                                            },
                                            children: !color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "absolute inset-0 flex items-center justify-center text-xs text-foreground dark:text-gray-100",
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                                lineNumber: 1165,
                                                columnNumber: 32
                                            }, this)
                                        }, `border-${color || "none"}`, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                            lineNumber: 1153,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                    lineNumber: 1151,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1150,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1135,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1174,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: onInsertImage,
                title: "Insert Image",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 1184,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1177,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: onInsertLink,
                title: "Insert Link",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 1193,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: onInsertTable,
                title: "Insert Table",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__["Table"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 1202,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "ghost",
                size: "sm",
                onClick: ()=>executeCommand(()=>editor.chain().focus().toggleCodeBlock().run()),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])((()=>{
                    try {
                        return editor.isActive("codeBlock");
                    } catch  {
                        return false;
                    }
                })() && "bg-muted dark:bg-gray-700"),
                title: "Code Block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                    lineNumber: 1218,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "w-px h-6 bg-border dark:bg-gray-700 mx-1"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                lineNumber: 1221,
                columnNumber: 7
            }, this),
            activeSection === "explanation" || activeSection?.startsWith("explanation-block-") ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: onAddTextBlock,
                        className: "h-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                className: "h-4 w-4 mr-1"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1233,
                                columnNumber: 13
                            }, this),
                            "Add Text Block"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1226,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: onAddPerAnswerExplanations,
                        disabled: !canAddPerAnswerExplanations,
                        className: "h-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                className: "h-4 w-4 mr-1"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                                lineNumber: 1244,
                                columnNumber: 13
                            }, this),
                            "Add Per-Answer Explanations"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
                        lineNumber: 1236,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true) : null
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx",
        lineNumber: 449,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>ImageUploadModal
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/input.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/upload.js [ssr] (ecmascript) <export default as Upload>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
function ImageUploadModal({ isOpen, onClose, onUpload }) {
    const [selectedFile, setSelectedFile] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [previewUrl, setPreviewUrl] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [uploading, setUploading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const handleFileChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((e)=>{
        const file = e.target.files?.[0];
        if (file) {
            if (!file.type.startsWith("image/")) {
                setError("Please select an image file");
                return;
            }
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setError(null);
        } else {
            setSelectedFile(null);
            setPreviewUrl(null);
        }
    }, []);
    const handleUploadClick = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!selectedFile) {
            setError("Please select an image file.");
            return;
        }
        setUploading(true);
        setError(null);
        try {
            await onUpload(selectedFile);
            setSelectedFile(null);
            setPreviewUrl(null);
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
            onClose();
        } catch (err) {
            setError(err.message || "Failed to upload image.");
        } finally{
            setUploading(false);
        }
    }, [
        selectedFile,
        onUpload,
        onClose,
        previewUrl
    ]);
    const handleClose = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        setSelectedFile(null);
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(null);
        setUploading(false);
        setError(null);
        onClose();
    }, [
        onClose,
        previewUrl
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: handleClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-[425px] bg-background dark:bg-gray-900 border-border dark:border-gray-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        className: "text-foreground dark:text-gray-100",
                        children: "Upload Image"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                        lineNumber: 75,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "grid gap-4 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "grid w-full max-w-sm items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "picture",
                                    className: "text-foreground dark:text-gray-100",
                                    children: "Image File"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "picture",
                                    type: "file",
                                    accept: "image/*",
                                    onChange: handleFileChange,
                                    className: "text-foreground dark:text-gray-100 bg-background dark:bg-gray-800 border-border dark:border-gray-600 file:text-foreground dark:file:text-gray-100"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        previewUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mt-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h4", {
                                    className: "text-sm font-medium mb-2 text-foreground dark:text-gray-100",
                                    children: "Preview:"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                    src: previewUrl,
                                    alt: "Image Preview",
                                    className: "max-w-full h-auto rounded-md border border-border dark:border-gray-600"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm text-red-500 dark:text-red-400",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                            lineNumber: 94,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            onClick: handleClose,
                            disabled: uploading,
                            className: "border-border dark:border-gray-600 text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-800",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleUploadClick,
                            disabled: !selectedFile || uploading,
                            className: "bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90",
                            children: uploading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "mr-2 h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                        lineNumber: 103,
                                        columnNumber: 17
                                    }, this),
                                    "Uploading..."
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                        className: "mr-2 h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                                        lineNumber: 108,
                                        columnNumber: 17
                                    }, this),
                                    "Upload"
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
            lineNumber: 73,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>LinkModal
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/input.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/link.js [ssr] (ecmascript) <export default as Link>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
function LinkModal({ isOpen, onClose, onSubmit, initialUrl = "", initialText = "" }) {
    const [url, setUrl] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialUrl);
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialText);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isOpen) {
            setUrl(initialUrl);
            setText(initialText);
            setError(null);
        }
    }, [
        isOpen,
        initialUrl,
        initialText
    ]);
    const handleSubmit = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        if (!url.trim()) {
            setError("URL cannot be empty.");
            return;
        }
        // Validate URL format
        try {
            new URL(url);
        } catch  {
            // If URL doesn't start with http:// or https://, add it
            if (!url.startsWith("http://") && !url.startsWith("https://")) {
                setError("URL must start with http:// or https://");
                return;
            }
        }
        onSubmit(url, text);
        setUrl("");
        setText("");
        onClose();
    }, [
        url,
        text,
        onSubmit,
        onClose
    ]);
    const handleKeyDown = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((e)=>{
        if (e.key === "Enter") {
            handleSubmit();
        }
    }, [
        handleSubmit
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-[425px] bg-background dark:bg-gray-900 border-border dark:border-gray-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        className: "text-foreground dark:text-gray-100",
                        children: "Insert Link"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "grid gap-4 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "grid items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "url",
                                    className: "text-foreground dark:text-gray-100",
                                    children: "URL"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "url",
                                    type: "url",
                                    placeholder: "https://example.com",
                                    value: url,
                                    onChange: (e)=>{
                                        setUrl(e.target.value);
                                        setError(null);
                                    },
                                    onKeyDown: handleKeyDown,
                                    autoFocus: true,
                                    className: "text-foreground dark:text-gray-100 bg-background dark:bg-gray-800 border-border dark:border-gray-600 placeholder:text-muted-foreground dark:placeholder:text-gray-500"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "grid items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "text",
                                    className: "text-foreground dark:text-gray-100",
                                    children: "Link Text (optional)"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "text",
                                    type: "text",
                                    placeholder: "Click here",
                                    value: text,
                                    onChange: (e)=>setText(e.target.value),
                                    onKeyDown: handleKeyDown,
                                    className: "text-foreground dark:text-gray-100 bg-background dark:bg-gray-800 border-border dark:border-gray-600 placeholder:text-muted-foreground dark:placeholder:text-gray-500"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm text-red-500 dark:text-red-400",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                            lineNumber: 102,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            onClick: onClose,
                            className: "border-border dark:border-gray-600 text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-800",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleSubmit,
                            className: "bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link$3e$__["Link"], {
                                    className: "mr-2 h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                "Insert Link"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "blocksToHTML",
    ()=>blocksToHTML,
    "blocksToHTMLAsync",
    ()=>blocksToHTMLAsync,
    "htmlToBlocks",
    ()=>htmlToBlocks
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/unified [external] (unified, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-parse [external] (remark-parse, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-gfm [external] (remark-gfm, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-rehype [external] (remark-rehype, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-stringify [external] (rehype-stringify, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
/**
 * Helper function to convert markdown to HTML
 */ async function markdownToHTML(markdown) {
    try {
        if (!markdown || !markdown.trim()) {
            return "<p></p>";
        }
        const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).process(markdown);
        let html = String(file);
        // Remove any wrapping HTML/body tags if present (unified might add them)
        html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
        html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
        html = html.trim();
        // Ensure we have valid HTML
        if (!html || html === "") {
            html = `<p>${markdown.replace(/\n/g, '<br>')}</p>`;
        }
        return html;
    } catch (error) {
        console.error("Error converting markdown to HTML:", error);
        // Fallback: convert markdown to HTML manually
        let fallback = markdown.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
        return `<p>${fallback}</p>`;
    }
}
function blocksToHTML(blocks) {
    if (!Array.isArray(blocks) || blocks.length === 0) {
        return "<p></p>";
    }
    // Sort blocks by order and convert each to HTML.
    // IMPORTANT: edit-mode RichTextEditor only accepts HTML, so we must include images/tables too
    // (bulk-uploaded questions often contain these blocks).
    const sorted = [
        ...blocks
    ].sort((a, b)=>(a.order ?? 999) - (b.order ?? 999));
    const htmlParts = [];
    for (const block of sorted){
        if (!block) continue;
        if (block.type === "text") {
            // Get HTML from block data - prioritize html over markdown
            let html = block.data?.html || "";
            const markdown = block.data?.markdown || "";
            const isEmptyHtml = !html || html.trim() === "" || html.trim() === "<p></p>" || html.trim() === "<p><br></p>" || html.trim() === "<p> </p>" || html.trim() === "<p><br/></p>" || html.trim() === "<div></div>" || html.trim() === "<div><br></div>";
            // Check if HTML contains raw markdown syntax (like **bold**, *italic*, lists, etc.)
            const htmlInnerText = html.replace(/<[^>]+>/g, '').trim();
            const markdownPatterns = [
                /\*\*[^*]+\*\*/,
                /\*[^*\n]+\*/,
                /^[-*+]\s/m,
                /^\d+\.\s/m,
                /^#{1,6}\s/m
            ];
            const containsMarkdownSyntax = !isEmptyHtml && markdownPatterns.some((pattern)=>pattern.test(htmlInnerText) || pattern.test(html));
            // If HTML is empty or contains markdown syntax, try to convert markdown to HTML
            if ((isEmptyHtml || containsMarkdownSyntax) && markdown && markdown.trim()) {
                // Basic synchronous markdown conversion for common patterns
                let converted = markdown;
                // Convert **bold** to <strong>
                converted = converted.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
                // Convert *italic* to <em> (but not **bold** which we already converted)
                converted = converted.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
                // Convert headers
                converted = converted.replace(/^### (.*$)/gim, '<h3>$1</h3>');
                converted = converted.replace(/^## (.*$)/gim, '<h2>$1</h2>');
                converted = converted.replace(/^# (.*$)/gim, '<h1>$1</h1>');
                // Paragraph breaks: \n\n -> new </p><p>. Single \n -> space (so one paragraph is not forced line-by-line)
                converted = converted.replace(/\n\n+/g, '</p><p>');
                converted = converted.replace(/\n/g, ' ');
                // Convert lists (basic)
                converted = converted.replace(/^[-*+]\s+(.*)$/gim, '<li>$1</li>');
                converted = converted.replace(/([\s\S]*)/i, (match)=>{
                    return match.replace(/(<li>[\s\S]*<\/li>)/i, '<ul>$1</ul>');
                });
                // Convert numbered lists
                converted = converted.replace(/^\d+\.\s+(.*)$/gim, '<li>$1</li>');
                converted = converted.replace(/([\s\S]*)/i, (match)=>{
                    return match.replace(/(<li>[\s\S]*<\/li>)/i, '<ol>$1</ol>');
                });
                // If markdown looks like HTML (starts with <), use it directly
                if (markdown.trim().startsWith("<")) {
                    html = markdown;
                } else {
                    // Wrap in paragraph if not already wrapped
                    if (!converted.trim().startsWith("<")) {
                        html = `<p>${converted}</p>`;
                    } else {
                        html = converted;
                    }
                }
            } else if (isEmptyHtml && block.data?.markdown) {
                const markdown = block.data.markdown;
                if (markdown.trim().startsWith("<")) {
                    html = markdown;
                } else {
                    html = `<p>${markdown}</p>`;
                }
            }
            if (!html && block.data?.content) {
                const content = block.data.content;
                if (typeof content === "string") {
                    html = content.trim().startsWith("<") ? content : `<p>${content}</p>`;
                }
            }
            if (html && html.trim()) htmlParts.push(html.trim());
            continue;
        }
        if (block.type === "table") {
            const tableHtml = block.data?.tableHtml || block.data?.html || "";
            if (tableHtml && typeof tableHtml === "string" && tableHtml.trim()) {
                htmlParts.push(tableHtml.trim());
            }
            continue;
        }
        if (block.type === "image" || block.type === "images") {
            const imagesRaw = block.data?.images;
            const urls = Array.isArray(imagesRaw) ? imagesRaw.map((img)=>typeof img === "string" ? img : img?.url).filter(Boolean) : [];
            for (const url of urls){
                htmlParts.push(`<img src="${String(url)}" alt="Image" />`);
            }
            continue;
        }
    }
    // If no text blocks found, return empty paragraph
    if (htmlParts.length === 0) {
        return "<p></p>";
    }
    // Join all HTML blocks together
    // TipTap can handle multiple block elements, so we can concatenate them
    return htmlParts.join("");
}
async function blocksToHTMLAsync(blocks) {
    if (!Array.isArray(blocks) || blocks.length === 0) {
        return "<p></p>";
    }
    const sorted = [
        ...blocks
    ].sort((a, b)=>(a.order ?? 999) - (b.order ?? 999));
    const htmlParts = [];
    for (const block of sorted){
        if (!block) continue;
        if (block.type === "text") {
            // Get HTML from block data - prioritize html over markdown
            let html = block.data?.html || "";
            const markdown = block.data?.markdown || "";
            // Check if HTML is empty or just empty tags
            const isEmptyHtml = !html || html.trim() === "" || html.trim() === "<p></p>" || html.trim() === "<p><br></p>" || html.trim() === "<p> </p>" || html.trim() === "<p><br/></p>" || html.trim() === "<div></div>" || html.trim() === "<div><br></div>";
            // Check if HTML contains raw markdown syntax (like **bold**, *italic*, lists, etc.)
            // This happens when markdown was saved as HTML without conversion
            const htmlInnerText = html.replace(/<[^>]+>/g, '').trim();
            const markdownPatterns = [
                /\*\*[^*]+\*\*/,
                /\*[^*\n]+\*/,
                /^[-*+]\s/m,
                /^\d+\.\s/m,
                /^#{1,6}\s/m
            ];
            const containsMarkdownSyntax = !isEmptyHtml && markdownPatterns.some((pattern)=>pattern.test(htmlInnerText) || pattern.test(html));
            // If HTML is empty or contains markdown syntax, convert markdown to HTML
            if ((isEmptyHtml || containsMarkdownSyntax) && markdown) {
                // If markdown looks like HTML (starts with <), use it directly
                if (markdown.trim().startsWith("<")) {
                    html = markdown;
                } else {
                    // Convert markdown to HTML properly
                    html = await markdownToHTML(markdown);
                }
            } else if (isEmptyHtml && !markdown) {
                // If HTML is empty and no markdown, check for content field (legacy)
                if (block.data?.content) {
                    const content = block.data.content;
                    if (typeof content === "string") {
                        if (content.trim().startsWith("<")) {
                            html = content;
                        } else {
                            // Convert content as markdown if it's not HTML
                            html = await markdownToHTML(content);
                        }
                    }
                }
            }
            if (html && html.trim()) htmlParts.push(html.trim());
            continue;
        }
        if (block.type === "table") {
            const tableHtml = block.data?.tableHtml || block.data?.html || "";
            if (tableHtml && typeof tableHtml === "string" && tableHtml.trim()) {
                htmlParts.push(tableHtml.trim());
            }
            continue;
        }
        if (block.type === "image" || block.type === "images") {
            const imagesRaw = block.data?.images;
            const urls = Array.isArray(imagesRaw) ? imagesRaw.map((img)=>typeof img === "string" ? img : img?.url).filter(Boolean) : [];
            for (const url of urls){
                htmlParts.push(`<img src="${String(url)}" alt="Image" />`);
            }
            continue;
        }
    }
    if (htmlParts.length === 0) return "<p></p>";
    return htmlParts.join("");
}
function htmlToBlocks(html, existingBlocks) {
    if (!html || typeof html !== "string" || html.trim() === "") {
        // If we have existing blocks, preserve the first text block's ID
        const existingTextBlock = existingBlocks?.find((b)=>b.type === "text");
        return [
            {
                id: existingTextBlock?.id || `text-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                type: "text",
                order: existingTextBlock?.order || 0,
                data: {
                    html: "<p></p>",
                    markdown: ""
                }
            }
        ];
    }
    // Clean up the HTML - ensure it's valid
    // IMPORTANT: Don't modify the HTML - preserve all inline styles (font-size, font-family, colors, etc.)
    let cleanedHtml = html.trim();
    // If the HTML doesn't start with a tag, wrap it in a paragraph
    if (!cleanedHtml.startsWith("<")) {
        cleanedHtml = `<p>${cleanedHtml}</p>`;
    }
    // Preserve existing block ID if available (for consistency)
    const existingTextBlock = existingBlocks?.find((b)=>b.type === "text");
    const blockId = existingTextBlock?.id || `text-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const blockOrder = existingTextBlock?.order || 0;
    if (("TURBOPACK compile-time value", "development") === "development" && (cleanedHtml.includes('style=') || cleanedHtml.includes('font-size') || cleanedHtml.includes('font-family'))) {
        console.log("htmlToBlocks: Preserving HTML with formatting:", cleanedHtml.substring(0, 200));
    }
    // Create a single text block with the HTML content
    // This preserves all formatting (bold, italic, font-size, font-family, colors, etc.)
    return [
        {
            id: blockId,
            type: "text",
            order: blockOrder,
            data: {
                html: cleanedHtml,
                markdown: ""
            }
        }
    ];
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>PerAnswerExplanationEditor
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/unified [external] (unified, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-parse [external] (remark-parse, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-gfm [external] (remark-gfm, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-rehype [external] (remark-rehype, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-stringify [external] (rehype-stringify, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function PerAnswerExplanationEditor({ blocks, onChange, onBlocksChange, editorRef, placeholder, className }) {
    const [htmlContent, setHtmlContent] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("<p></p>");
    const [isConverting, setIsConverting] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const editorInstanceRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const lastEmittedHtmlRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])("");
    const isInternalChangeRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const blocksRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(blocks);
    const hasConvertedRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    // Convert blocks to HTML when blocks change
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const convertBlocks = async ()=>{
            // Capture the internal change flag at the start to avoid race conditions
            const isInternal = isInternalChangeRef.current;
            if (isInternal) {
                isInternalChangeRef.current = false;
                blocksRef.current = blocks;
                return;
            }
            // Check if blocks actually changed (by comparing references and content)
            const blocksChanged = blocksRef.current !== blocks && JSON.stringify(blocksRef.current) !== JSON.stringify(blocks);
            if (!blocksChanged && editorInstanceRef.current) {
                // Blocks haven't actually changed, skip update
                return;
            }
            blocksRef.current = blocks;
            // Helper function to normalize list HTML and remove excessive spacing
            const normalizeListHTML = (html)=>{
                if (!html || !html.includes('<li')) return html;
                let normalized = html;
                // Remove <p> tags inside <li> elements (TipTap doesn't use them, they cause spacing issues)
                // But preserve nested <ul>/<ol> structures inside <li>
                const processListItem = (content)=>{
                    // First, check if this content contains nested lists - if so, preserve them
                    const hasNestedList = /<[uo]l[\s>]/.test(content);
                    if (hasNestedList) {
                        // For items with nested lists, be more careful
                        // Remove <p> tags but preserve the nested list structure
                        let cleaned = content// Remove <p> tags that wrap everything (but not nested lists)
                        .replace(/^<p[^>]*>([\s\S]*?)<\/p>$/gi, '$1')// Remove <p> tags that are direct children (but preserve nested lists)
                        .replace(/<p[^>]*>([^<]*(?:<[uo]l[\s\S]*?<\/[uo]l>)?[^<]*)<\/p>/gi, '$1')// Remove standalone <p> tags (not containing lists)
                        .replace(/<p[^>]*>([^<]*)<\/p>/gi, '$1')// Remove <div> tags
                        .replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '')// Normalize whitespace but preserve list structure
                        .replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+(?=<)/g, '') // Remove spaces before tags
                        .replace(/>\s+/g, '> ') // Normalize spaces after tags
                        ;
                        return cleaned;
                    } else {
                        // For items without nested lists, remove all <p> and <div> tags
                        let cleaned = content.replace(/<p[^>]*>/gi, '').replace(/<\/p>/gi, '').replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '').replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
                        return cleaned;
                    }
                };
                // Process list items, handling nested lists carefully
                // Use a recursive approach to handle deeply nested lists
                let changed = true;
                let iterations = 0;
                while(changed && iterations < 10){
                    const before = normalized;
                    normalized = normalized.replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi, (match, liAttrs, content)=>{
                        const cleaned = processListItem(content);
                        return `<li${liAttrs || ''}>${cleaned}</li>`;
                    });
                    changed = normalized !== before;
                    iterations++;
                }
                // Remove excessive whitespace between list items
                normalized = normalized.replace(/(<\/li>)\s+(<li)/gi, '$1$2');
                // Remove empty paragraphs before/after lists
                normalized = normalized.replace(/<p[^>]*>\s*<\/p>\s*(<[uo]l)/gi, '$1');
                normalized = normalized.replace(/(<\/[uo]l>)\s*<p[^>]*>\s*<\/p>/gi, '$1');
                return normalized;
            };
            // Helper function to merge split ordered lists that are separated by images
            // Images are kept OUTSIDE the list (not as list items) but numbering continues using start attribute
            const mergeSplitOrderedLists = (html)=>{
                let result = html;
                let changed = true;
                let iterations = 0;
                const maxIterations = 10 // Prevent infinite loops
                ;
                // Keep processing until no more changes (to handle multiple splits)
                while(changed && iterations < maxIterations){
                    iterations++;
                    changed = false;
                    const beforeResult = result;
                    // Pattern to match: </ol> followed by content (images, etc.), then <ol>
                    const pattern = /(<ol[^>]*>)([\s\S]*?)(<\/ol>)\s*((?:<img[^>]*>|<p[^>]*>[\s\S]*?<\/p>|<div[^>]*>[\s\S]*?<\/div>|<figure[^>]*>[\s\S]*?<\/figure>)\s*)(<ol[^>]*>)/gi;
                    result = result.replace(pattern, (match, openTag1, listContent1, closeTag1, imageContent, openTag2)=>{
                        // Count only top-level list items (not nested ones)
                        // We need to track depth for both <ol>/</ol> and <ul>/</ul> tags
                        let itemCount = 0;
                        let depth = 0;
                        let i = 0;
                        while(i < listContent1.length){
                            const remaining = listContent1.substring(i);
                            // Check for opening list tags (<ol> or <ul>)
                            if (remaining.match(/^<(ol|ul)[^>]*>/i)) {
                                depth++;
                                const listMatch = remaining.match(/^<(ol|ul)[^>]*>/i);
                                i += listMatch[0].length;
                                continue;
                            } else if (remaining.match(/^<\/(ol|ul)>/i)) {
                                depth--;
                                const closeMatch = remaining.match(/^<\/(ol|ul)>/i);
                                i += closeMatch[0].length;
                                continue;
                            } else if (remaining.match(/^<li[^>]*>/i) && depth === 0) {
                                itemCount++;
                                const liMatch = remaining.match(/^<li[^>]*>/i);
                                i += liMatch[0].length;
                                continue;
                            }
                            i++;
                        }
                        // If depth tracking resulted in 0 items, something went wrong
                        // This shouldn't happen, but as a safety check, verify the list has content
                        if (itemCount === 0 && listContent1.trim().length > 0) {
                            // Last resort: count all <li> tags (this might include nested, but better than 0)
                            const listItemMatches = listContent1.match(/<li[^>]*>/gi);
                            itemCount = listItemMatches ? listItemMatches.length : 0;
                        }
                        // Clean up image content - remove wrapping <p> or <div> tags
                        let cleanImageContent = imageContent.trim();
                        cleanImageContent = cleanImageContent.replace(/<p[^>]*>(<img[^>]*>)<\/p>/gi, '$1');
                        cleanImageContent = cleanImageContent.replace(/<div[^>]*>(<img[^>]*>)<\/div>/gi, '$1');
                        // Add start attribute to the second <ol> to continue numbering
                        let newOpenTag2 = openTag2.replace(/\s+start\s*=\s*["']?\d+["']?/gi, '');
                        // Ensure start attribute is properly added
                        if (newOpenTag2.endsWith('>')) {
                            newOpenTag2 = newOpenTag2.slice(0, -1) + ` start="${itemCount + 1}">`;
                        } else {
                            newOpenTag2 = newOpenTag2 + ` start="${itemCount + 1}">`;
                        }
                        changed = true;
                        // Return: first list + image content (outside list) + second list with start attribute
                        return `${openTag1}${listContent1}${closeTag1}\n${cleanImageContent}\n${newOpenTag2}`;
                    });
                    if (result === beforeResult) {
                        changed = false;
                    }
                }
                return result;
            };
            // Helper function to convert markdown to HTML
            const convertMarkdownToHTML = async (markdown)=>{
                try {
                    if (!markdown || !markdown.trim()) {
                        return "<p></p>";
                    }
                    // If markdown already looks like HTML, normalize it and return
                    if (markdown.trim().startsWith("<")) {
                        return normalizeListHTML(markdown.trim());
                    }
                    // Use unified to convert markdown to HTML
                    const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]) // This handles lists, tables, etc.
                    .use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
                        allowDangerousHtml: true
                    }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
                        allowDangerousHtml: true
                    }).process(markdown);
                    let html = String(file);
                    html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
                    html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
                    html = html.trim();
                    // Fix split ordered lists caused by images between list items
                    html = mergeSplitOrderedLists(html);
                    // Ensure we have valid HTML
                    if (!html || html === "") {
                        html = `<p>${markdown.replace(/\n/g, '<br>')}</p>`;
                    }
                    // Normalize list HTML to remove excessive spacing from markdown conversion
                    html = normalizeListHTML(html);
                    return html;
                } catch (error) {
                    console.error("Error converting markdown to HTML:", error);
                    // Fallback: convert markdown to HTML manually
                    let fallback = markdown;
                    // Convert headings
                    fallback = fallback.replace(/^######\s+(.+)$/gm, '<h6>$1</h6>');
                    fallback = fallback.replace(/^#####\s+(.+)$/gm, '<h5>$1</h5>');
                    fallback = fallback.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');
                    fallback = fallback.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
                    fallback = fallback.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
                    fallback = fallback.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');
                    // Convert lists - handle text before lists properly
                    // First, split by double newlines to get paragraphs/sections
                    const sections = fallback.split(/\n\n+/);
                    const processedSections = [];
                    for (const section of sections){
                        const lines = section.split('\n');
                        const processedLines = [];
                        let inList = false;
                        let currentParagraph = [];
                        for(let i = 0; i < lines.length; i++){
                            const line = lines[i].trim();
                            // Check if line starts with list marker (-, *, +)
                            const listMatch = line.match(/^([-*+])\s+(.+)$/);
                            if (listMatch) {
                                // If we have accumulated paragraph text, output it first
                                if (currentParagraph.length > 0) {
                                    processedLines.push(`<p>${currentParagraph.join(' ')}</p>`);
                                    currentParagraph = [];
                                }
                                if (!inList) {
                                    processedLines.push('<ul>');
                                    inList = true;
                                }
                                processedLines.push(`<li>${listMatch[2]}</li>`);
                            } else {
                                if (inList) {
                                    processedLines.push('</ul>');
                                    inList = false;
                                }
                                if (line) {
                                    currentParagraph.push(line);
                                }
                            }
                        }
                        // Close list if still open
                        if (inList) {
                            processedLines.push('</ul>');
                        }
                        // Output any remaining paragraph text
                        if (currentParagraph.length > 0) {
                            processedLines.push(`<p>${currentParagraph.join(' ')}</p>`);
                        }
                        if (processedLines.length > 0) {
                            processedSections.push(processedLines.join('\n'));
                        }
                    }
                    fallback = processedSections.join('\n');
                    // Convert bold and italic (after lists, but process inside list items too)
                    // First convert **bold** (double asterisks) - must be done before single *
                    fallback = fallback.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
                    // Then convert *italic* (single asterisks, but not inside **)
                    // Match *text* where text doesn't contain asterisks or newlines
                    fallback = fallback.replace(/(^|[^*])\*([^*\n]+?)\*([^*]|$)/g, '$1<em>$2</em>$3');
                    // The list structure is already in place, no need to split again
                    // Just ensure we have valid HTML
                    if (!fallback || fallback.trim() === "") {
                        return `<p>${markdown.replace(/\n/g, '<br>')}</p>`;
                    }
                    return fallback;
                }
            };
            // Check if any blocks have markdown but no HTML - need to convert and save
            const needsConversion = blocks.some((block)=>{
                if (block.type !== "text") return false;
                const html = block.data?.html || "";
                const trimmedHtml = html.trim();
                const hasHtml = trimmedHtml && trimmedHtml !== "<p></p>" && trimmedHtml !== "<p><br></p>" && trimmedHtml !== "<p> </p>" && trimmedHtml !== "<p><br/></p>" && trimmedHtml !== "<div></div>" && trimmedHtml !== "<div><br></div>" && trimmedHtml.startsWith("<");
                const hasMarkdown = block.data?.markdown && block.data.markdown.trim();
                return !hasHtml && hasMarkdown;
            });
            // If we need to convert markdown to HTML, do it and save back to blocks
            if (needsConversion && !hasConvertedRef.current && onBlocksChange) {
                hasConvertedRef.current = true;
                setIsConverting(true);
                try {
                    // Convert each block's markdown to HTML and update blocks
                    const updatedBlocks = await Promise.all(blocks.map(async (block)=>{
                        if (block.type === "text") {
                            const html = block.data?.html || "";
                            const trimmedHtml = html.trim();
                            const hasHtml = trimmedHtml && trimmedHtml !== "<p></p>" && trimmedHtml !== "<p><br></p>" && trimmedHtml !== "<p> </p>" && trimmedHtml !== "<p><br/></p>" && trimmedHtml !== "<div></div>" && trimmedHtml !== "<div><br></div>" && trimmedHtml.startsWith("<");
                            const hasMarkdown = !!(block.data?.markdown && block.data.markdown.trim());
                            // If block has markdown but no HTML, convert it
                            if (!hasHtml && hasMarkdown) {
                                const convertedHtml = await convertMarkdownToHTML(block.data.markdown);
                                // HTML is already normalized in convertMarkdownToHTML
                                return {
                                    ...block,
                                    data: {
                                        ...block.data,
                                        html: convertedHtml,
                                        markdown: block.data.markdown
                                    }
                                };
                            }
                        }
                        return block;
                    }));
                    // Update blocks with converted HTML
                    onBlocksChange(updatedBlocks);
                    // Now get the HTML for display
                    const html = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTMLAsync"])(updatedBlocks);
                    const newHtml = normalizeListHTML(html || "<p></p>");
                    setHtmlContent(newHtml);
                    setIsConverting(false);
                    // Reset conversion flag after a delay to allow re-conversion if needed
                    setTimeout(()=>{
                        hasConvertedRef.current = false;
                    }, 1000);
                    return;
                } catch (error) {
                    console.error("Error converting markdown to HTML in per-answer explanation:", error);
                    hasConvertedRef.current = false;
                    setIsConverting(false);
                }
            }
            setIsConverting(true);
            try {
                const html = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTMLAsync"])(blocks);
                const newHtml = normalizeListHTML(html || "<p></p>");
                // Normalize HTML for comparison (remove extra whitespace)
                const normalizeHtml = (h)=>h.replace(/\s+/g, ' ').trim();
                const normalizedNew = normalizeHtml(newHtml);
                const normalizedLastEmitted = normalizeHtml(lastEmittedHtmlRef.current);
                // Only update editor if content is different from what we last emitted
                // This means it's an external change (e.g., from the other panel)
                if (editorInstanceRef.current) {
                    const currentHtml = editorInstanceRef.current.getHTML();
                    const normalizedCurrent = normalizeHtml(currentHtml);
                    // If the new HTML matches what we last emitted, this is a re-render from our own change
                    // Skip updating the editor to avoid interrupting typing
                    if (normalizedNew === normalizedLastEmitted && normalizedLastEmitted !== "") {
                        // This is a re-render from our own change, just update state but don't touch editor
                        setHtmlContent(newHtml);
                        setIsConverting(false);
                        return;
                    }
                    // If the new HTML is different from current editor content, it's an external change
                    if (normalizedCurrent !== normalizedNew) {
                        setHtmlContent(newHtml);
                        // Only update editor if it's not currently focused (user is not typing)
                        // This prevents interrupting the user's typing
                        const isFocused = editorInstanceRef.current.isFocused;
                        if (!isFocused) {
                            // Use requestAnimationFrame to ensure we don't interrupt typing
                            requestAnimationFrame(()=>{
                                if (editorInstanceRef.current && !editorInstanceRef.current.isFocused) {
                                    const editorHtml = editorInstanceRef.current.getHTML();
                                    const normalizedEditor = normalizeHtml(editorHtml);
                                    // Double-check the editor hasn't changed since we scheduled this update
                                    if (normalizedEditor !== normalizedNew) {
                                        editorInstanceRef.current.commands.setContent(newHtml, {
                                            emitUpdate: false
                                        });
                                    }
                                }
                            });
                        }
                    // If editor is focused, we'll update it later when it loses focus
                    } else {
                        // Content matches, just update state
                        setHtmlContent(newHtml);
                    }
                } else {
                    // Editor not ready yet, just update state
                    setHtmlContent(newHtml);
                }
            } catch (error) {
                console.error("Error converting blocks to HTML:", error);
                setHtmlContent("<p></p>");
            } finally{
                setIsConverting(false);
            }
        };
        convertBlocks();
    }, [
        blocks
    ]);
    const handleChange = (html)=>{
        // Mark this as an internal change to prevent the useEffect from resetting the editor
        isInternalChangeRef.current = true;
        lastEmittedHtmlRef.current = html;
        setHtmlContent(html);
        onChange(html);
    };
    const handleEditorRef = (editor)=>{
        editorInstanceRef.current = editor;
        if (editorRef) {
            editorRef(editor);
        }
        // Ensure editor is properly set up with focus handlers
        if (editor) {
            editor.on("focus", ()=>{
                // Notify parent that this editor is now active
                if (editorRef) {
                    editorRef(editor);
                }
            });
        }
    };
    if (isConverting) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: className,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "border rounded-lg flex items-center justify-center py-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground text-sm",
                    children: "Loading..."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx",
                    lineNumber: 513,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx",
                lineNumber: 512,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx",
            lineNumber: 511,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: className,
        onClick: (e)=>{
            // Focus the editor when the container is clicked
            if (editorInstanceRef.current) {
                editorInstanceRef.current.commands.focus();
                if (editorRef) {
                    editorRef(editorInstanceRef.current);
                }
            }
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
            content: htmlContent,
            onChange: handleChange,
            editorRef: handleEditorRef,
            placeholder: placeholder || "Enter explanation...",
            className: ""
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx",
            lineNumber: 532,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx",
        lineNumber: 520,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>ExplanationBlockEditor
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$advanced$2d$table$2d$editor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-up.js [ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-square.js [ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/unified [external] (unified, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-parse [external] (remark-parse, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-gfm [external] (remark-gfm, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-rehype [external] (remark-rehype, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-stringify [external] (rehype-stringify, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$advanced$2d$table$2d$editor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$advanced$2d$table$2d$editor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
;
;
// Helper to convert markdown table to HTML (moved outside to prevent recreation)
async function convertMarkdownTableToHTML(markdown) {
    try {
        if (!markdown || !markdown.trim()) {
            return "";
        }
        const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).process(markdown);
        let html = String(file);
        html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
        html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
        html = html.trim();
        if (html.includes("<table")) {
            const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
            if (tableMatch) {
                return tableMatch[0];
            }
        }
        return html;
    } catch (error) {
        console.error("Error converting markdown table to HTML:", error);
        return "";
    }
}
// Stable component for table editing - memoized to prevent unnecessary re-renders
const TableBlockEditor = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["memo"])(({ blockId, blockHtml, detectedTable, onTableChange, editorRef })=>{
    const [tableHtml, setTableHtml] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(()=>{
        // Initialize with existing HTML if available
        if (blockHtml && blockHtml.includes("<table")) {
            return blockHtml;
        }
        return "";
    });
    const [isConverting, setIsConverting] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const hasConvertedRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    // Use stable initial content - only update if blockHtml actually changed significantly
    // MUST be called before any early returns to follow rules of hooks
    const stableInitialContent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        // Prefer local state (tableHtml) which is only updated when we convert or user edits
        // Only fall back to blockHtml if tableHtml is empty
        if (tableHtml && tableHtml.includes("<table")) {
            return tableHtml;
        }
        if (blockHtml && blockHtml.includes("<table")) {
            return blockHtml;
        }
        return "";
    }, [
        tableHtml,
        blockHtml
    ]) // Include blockHtml in deps for initial load
    ;
    // Stable onChange handler - memoized to prevent re-renders
    // MUST be called before any early returns to follow rules of hooks
    const handleChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((payload)=>{
        setTableHtml(payload.html); // Update local state
        onTableChange(payload);
    }, [
        onTableChange
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // If we have HTML table already, use it (even if we've converted before, update if blockHtml changed)
        if (blockHtml && blockHtml.includes("<table")) {
            // Only update if the HTML actually changed
            if (tableHtml !== blockHtml) {
                setTableHtml(blockHtml);
                hasConvertedRef.current = true;
            }
            return;
        }
        // Only convert markdown table once
        if (hasConvertedRef.current) return;
        // If we detected a markdown table, convert it (only once)
        if (detectedTable.isTable && detectedTable.tableMarkdown) {
            hasConvertedRef.current = true;
            setIsConverting(true);
            convertMarkdownTableToHTML(detectedTable.tableMarkdown).then((html)=>{
                if (html && html.includes("<table")) {
                    setTableHtml(html);
                    // Save the converted HTML immediately
                    onTableChange({
                        html: html,
                        markdown: detectedTable.tableMarkdown || ""
                    });
                }
                setIsConverting(false);
            }).catch((error)=>{
                console.error("Failed to convert markdown table:", error);
                setIsConverting(false);
                hasConvertedRef.current = false; // Allow retry
            });
        }
    }, [
        blockHtml,
        detectedTable,
        onTableChange,
        tableHtml
    ]); // Include tableHtml to detect changes
    // Early returns AFTER all hooks
    if (isConverting) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "border border-border rounded-md p-2 bg-muted/40 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground",
                children: "Converting markdown table..."
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                lineNumber: 140,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
            lineNumber: 139,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    if (!stableInitialContent || !stableInitialContent.includes("<table")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "border border-border rounded-md p-2 bg-muted/40",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground",
                children: "No table content"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                lineNumber: 148,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
            lineNumber: 147,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$advanced$2d$table$2d$editor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        initialContent: stableInitialContent,
        initialFormat: "html",
        onChange: handleChange,
        className: "",
        showToolbar: false,
        editorRef: editorRef
    }, blockId, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
        lineNumber: 154,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
TableBlockEditor.displayName = "TableBlockEditor";
// Helper function to normalize list HTML and remove excessive spacing
function normalizeListHTML(html) {
    if (!html || !html.includes('<li')) return html;
    let normalized = html;
    // Remove <p> tags inside <li> elements (TipTap doesn't use them, they cause spacing issues)
    // But preserve nested <ul>/<ol> structures inside <li>
    // Use a more sophisticated approach that handles nested lists correctly
    const processListItem = (content)=>{
        // First, check if this content contains nested lists - if so, preserve them
        const hasNestedList = /<[uo]l[\s>]/.test(content);
        if (hasNestedList) {
            // For items with nested lists, be more careful
            // Remove <p> tags but preserve the nested list structure
            let cleaned = content// Remove <p> tags that wrap everything (but not nested lists)
            .replace(/^<p[^>]*>([\s\S]*?)<\/p>$/gi, '$1')// Remove <p> tags that are direct children (but preserve nested lists)
            .replace(/<p[^>]*>([^<]*(?:<[uo]l[\s\S]*?<\/[uo]l>)?[^<]*)<\/p>/gi, '$1')// Remove standalone <p> tags (not containing lists)
            .replace(/<p[^>]*>([^<]*)<\/p>/gi, '$1')// Remove <div> tags
            .replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '')// Normalize whitespace but preserve list structure
            .replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+(?=<)/g, '') // Remove spaces before tags
            .replace(/>\s+/g, '> ') // Normalize spaces after tags
            ;
            return cleaned;
        } else {
            // For items without nested lists, remove all <p> and <div> tags
            let cleaned = content.replace(/<p[^>]*>/gi, '').replace(/<\/p>/gi, '').replace(/<div[^>]*>/gi, '').replace(/<\/div>/gi, '').replace(/\n\s*\n\s*/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
            return cleaned;
        }
    };
    // Process list items, handling nested lists carefully
    // Use a recursive approach to handle deeply nested lists
    let changed = true;
    let iterations = 0;
    while(changed && iterations < 10){
        const before = normalized;
        normalized = normalized.replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi, (match, liAttrs, content)=>{
            const cleaned = processListItem(content);
            return `<li${liAttrs || ''}>${cleaned}</li>`;
        });
        changed = normalized !== before;
        iterations++;
    }
    // Remove excessive whitespace between list items
    normalized = normalized.replace(/(<\/li>)\s+(<li)/gi, '$1$2');
    // Remove empty paragraphs before/after lists
    normalized = normalized.replace(/<p[^>]*>\s*<\/p>\s*(<[uo]l)/gi, '$1');
    normalized = normalized.replace(/(<\/[uo]l>)\s*<p[^>]*>\s*<\/p>/gi, '$1');
    return normalized;
}
// Helper function to merge split ordered lists that are separated by images
// Images are kept OUTSIDE the list (not as list items) but numbering continues using start attribute
function mergeSplitOrderedLists(html) {
    let result = html;
    let changed = true;
    let iterations = 0;
    const maxIterations = 10 // Prevent infinite loops
    ;
    // Keep processing until no more changes (to handle multiple splits)
    while(changed && iterations < maxIterations){
        iterations++;
        changed = false;
        const beforeResult = result;
        // Pattern to match: </ol> followed by content (images, etc.), then <ol>
        const pattern = /(<ol[^>]*>)([\s\S]*?)(<\/ol>)\s*((?:<img[^>]*>|<p[^>]*>[\s\S]*?<\/p>|<div[^>]*>[\s\S]*?<\/div>|<figure[^>]*>[\s\S]*?<\/figure>)\s*)(<ol[^>]*>)/gi;
        result = result.replace(pattern, (match, openTag1, listContent1, closeTag1, imageContent, openTag2)=>{
            // Count only top-level list items (not nested ones)
            // We need to track depth for both <ol>/</ol> and <ul>/</ul> tags
            let itemCount = 0;
            let depth = 0;
            let i = 0;
            while(i < listContent1.length){
                const remaining = listContent1.substring(i);
                // Check for opening list tags (<ol> or <ul>)
                if (remaining.match(/^<(ol|ul)[^>]*>/i)) {
                    depth++;
                    const listMatch = remaining.match(/^<(ol|ul)[^>]*>/i);
                    i += listMatch[0].length;
                    continue;
                } else if (remaining.match(/^<\/(ol|ul)>/i)) {
                    depth--;
                    const closeMatch = remaining.match(/^<\/(ol|ul)>/i);
                    i += closeMatch[0].length;
                    continue;
                } else if (remaining.match(/^<li[^>]*>/i) && depth === 0) {
                    itemCount++;
                    const liMatch = remaining.match(/^<li[^>]*>/i);
                    i += liMatch[0].length;
                    continue;
                }
                i++;
            }
            // If depth tracking resulted in 0 items, something went wrong
            // This shouldn't happen, but as a safety check, verify the list has content
            if (itemCount === 0 && listContent1.trim().length > 0) {
                // Last resort: count all <li> tags (this might include nested, but better than 0)
                const listItemMatches = listContent1.match(/<li[^>]*>/gi);
                itemCount = listItemMatches ? listItemMatches.length : 0;
            }
            // Clean up image content - remove wrapping <p> or <div> tags
            let cleanImageContent = imageContent.trim();
            cleanImageContent = cleanImageContent.replace(/<p[^>]*>(<img[^>]*>)<\/p>/gi, '$1');
            cleanImageContent = cleanImageContent.replace(/<div[^>]*>(<img[^>]*>)<\/div>/gi, '$1');
            // Add start attribute to the second <ol> to continue numbering
            let newOpenTag2 = openTag2.replace(/\s+start\s*=\s*["']?\d+["']?/gi, '');
            // Ensure start attribute is properly added
            if (newOpenTag2.endsWith('>')) {
                newOpenTag2 = newOpenTag2.slice(0, -1) + ` start="${itemCount + 1}">`;
            } else {
                newOpenTag2 = newOpenTag2 + ` start="${itemCount + 1}">`;
            }
            changed = true;
            // Return: first list + image content (outside list) + second list with start attribute
            return `${openTag1}${listContent1}${closeTag1}\n${cleanImageContent}\n${newOpenTag2}`;
        });
        if (result === beforeResult) {
            changed = false;
        }
    }
    return result;
}
// Helper to convert markdown to HTML for text blocks
async function convertMarkdownToHTML(markdown) {
    try {
        if (!markdown || !markdown.trim()) {
            return "<p></p>";
        }
        // If markdown already looks like HTML, normalize it and return
        if (markdown.trim().startsWith("<")) {
            return normalizeListHTML(markdown.trim());
        }
        const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
            allowDangerousHtml: true
        }).process(markdown);
        let html = String(file);
        html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
        html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
        html = html.trim();
        // Fix split ordered lists caused by images between list items
        html = mergeSplitOrderedLists(html);
        // Ensure we have valid HTML
        if (!html || html === "") {
            html = `<p>${markdown.replace(/\n/g, '<br>')}</p>`;
        }
        // Normalize list HTML to remove excessive spacing from markdown conversion
        html = normalizeListHTML(html);
        return html;
    } catch (error) {
        console.error("Error converting markdown to HTML:", error);
        // Fallback: convert markdown to HTML manually
        let fallback = markdown;
        // Convert headings first (before other conversions)
        // Process from most specific (H6) to least specific (H1) to avoid conflicts
        // H6: ###### Heading (6 hashes)
        fallback = fallback.replace(/^######\s+(.+)$/gm, '<h6>$1</h6>');
        // H5: ##### Heading (5 hashes)
        fallback = fallback.replace(/^#####\s+(.+)$/gm, '<h5>$1</h5>');
        // H4: #### Heading (4 hashes)
        fallback = fallback.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');
        // H3: ### Heading (3 hashes)
        fallback = fallback.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
        // H2: ## Heading (2 hashes)
        fallback = fallback.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
        // H1: # Heading (1 hash - must be last to avoid matching others)
        fallback = fallback.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');
        // Convert bold and italic
        fallback = fallback.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        fallback = fallback.replace(/\*(.*?)\*/g, '<em>$1</em>');
        // Convert line breaks - preserve paragraph structure
        // Split by double newlines to create paragraphs
        const paragraphs = fallback.split(/\n\n+/);
        const htmlParagraphs = paragraphs.map((p)=>{
            const trimmed = p.trim();
            if (!trimmed) return '';
            // If it's already a heading, return as-is
            if (trimmed.match(/^<h[1-6]>/)) {
                return trimmed;
            }
            // Otherwise, wrap in paragraph and convert single newlines to <br>
            return `<p>${trimmed.replace(/\n/g, '<br>')}</p>`;
        }).filter((p)=>p).join('');
        return htmlParagraphs || '<p></p>';
    }
}
// Component to handle markdown-to-HTML conversion for text blocks
const TextBlockEditor = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["memo"])(({ blockId, blockHtml, blockMarkdown, onChange, editorRef, placeholder, className })=>{
    const [isConverting, setIsConverting] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [convertedHtml, setConvertedHtml] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const hasConvertedRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])("") // Track which markdown we've converted
    ;
    // Determine if we need to convert markdown
    const needsConversion = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        // Check if blockHtml is actually HTML (starts with <) or just empty/placeholder
        const hasValidHtml = blockHtml && blockHtml.trim() && blockHtml !== "<p></p>" && blockHtml !== "<p><br></p>" && blockHtml.trim().startsWith("<") // Must be actual HTML, not markdown
        ;
        // If we have valid HTML, no conversion needed
        if (hasValidHtml) {
            return false;
        }
        // If we have markdown but no valid HTML, we need to convert
        if (blockMarkdown && blockMarkdown.trim()) {
            return true;
        }
        return false;
    }, [
        blockHtml,
        blockMarkdown
    ]);
    // Convert markdown to HTML when needed
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Reset conversion flag if markdown changed
        if (hasConvertedRef.current !== blockMarkdown) {
            hasConvertedRef.current = "";
        }
        if (!needsConversion || !blockMarkdown || !blockMarkdown.trim()) {
            return;
        }
        // Skip if we've already converted this exact markdown
        if (hasConvertedRef.current === blockMarkdown) {
            return;
        }
        // Convert markdown to HTML
        hasConvertedRef.current = blockMarkdown;
        setIsConverting(true);
        convertMarkdownToHTML(blockMarkdown).then((html)=>{
            setConvertedHtml(html);
            // Save the converted HTML immediately
            onChange(html);
            setIsConverting(false);
        }).catch((error)=>{
            console.error("[TextBlockEditor] Failed to convert markdown to HTML:", error);
            setIsConverting(false);
            hasConvertedRef.current = ""; // Allow retry
        });
    }, [
        needsConversion,
        blockMarkdown,
        blockId,
        onChange
    ]);
    // Use converted HTML if available, otherwise use blockHtml as-is.
    // Do not re-normalize on every parent update — that changes the content prop
    // while typing and forces RichTextEditor to reset the cursor.
    const contentToRender = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        // If we have converted HTML, use it (already normalized)
        if (convertedHtml && convertedHtml.trim() && convertedHtml !== "<p></p>") {
            return convertedHtml;
        }
        // Only use blockHtml if it's actual HTML (starts with <)
        if (blockHtml && blockHtml.trim() && blockHtml !== "<p></p>" && blockHtml.trim().startsWith("<")) {
            return blockHtml;
        }
        // If we're converting, show empty until conversion completes
        if (isConverting) {
            return "<p></p>";
        }
        return "<p></p>";
    }, [
        convertedHtml,
        blockHtml,
        isConverting
    ]);
    // Show loading state while converting
    if (isConverting) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "border border-border rounded-md p-2 bg-muted/40 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground",
                children: "Converting markdown..."
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                lineNumber: 506,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
            lineNumber: 505,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        content: contentToRender,
        onChange: onChange,
        editorRef: editorRef,
        placeholder: placeholder,
        className: className
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
        lineNumber: 512,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
TextBlockEditor.displayName = "TextBlockEditor";
function ExplanationBlockEditor({ blocks, onChange, choices, perAnswerExplanations, onPerAnswerExplanationChange, activeSection, activePerAnswerLabel, onSectionChange, onInsertImage, onInsertLink, onInsertTable, editorRefs }) {
    const textBlockEditorRefs = editorRefs.textBlocks;
    // Track which blocks have been converted to prevent re-conversion
    const convertedBlocksRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(new Set());
    const lastBlocksRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])("");
    // Convert markdown blocks to HTML when blocks change (but only if blocks actually changed)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Create a signature of the blocks to detect actual changes
        const blocksSignature = JSON.stringify(blocks.map((b)=>({
                id: b.id,
                hasMarkdown: !!(b.data?.markdown && b.data.markdown.trim()),
                hasHtml: !!(b.data?.html && b.data.html.trim() && b.data.html !== "<p></p>"),
                hasTableHtml: !!(b.data?.tableHtml && b.data.tableHtml.includes("<table"))
            })));
        // Skip if blocks haven't actually changed
        if (lastBlocksRef.current === blocksSignature) return;
        lastBlocksRef.current = blocksSignature;
        // First, ensure blocks with HTML tables also have tableHtml set
        const blocksWithTableHtml = blocks.map((block)=>{
            if (block.type === "text") {
                const html = block.data?.html || "";
                const hasTableHtml = block.data?.tableHtml || "";
                // If HTML contains a table but tableHtml is not set, set it
                if (html && html.includes("<table") && !hasTableHtml) {
                    return {
                        ...block,
                        data: {
                            ...block.data,
                            tableHtml: html
                        }
                    };
                }
            }
            return block;
        });
        // Update blocks if any needed tableHtml set
        const needsTableHtmlUpdate = blocksWithTableHtml.some((block, index)=>{
            return block.data?.tableHtml !== blocks[index].data?.tableHtml;
        });
        if (needsTableHtmlUpdate) {
            onChange(blocksWithTableHtml);
            return; // Let the next effect handle conversion
        }
        const convertBlocks = async ()=>{
            const blocksToConvert = blocks.filter((block)=>{
                if (block.type !== "text") return false;
                const hasMarkdown = !!(block.data?.markdown && block.data.markdown.trim());
                // Check for valid HTML - including table HTML
                const html = block.data?.html || "";
                const tableHtml = block.data?.tableHtml || "";
                const hasValidHtml = !!(html && html.trim() && html !== "<p></p>" && html !== "<p><br></p>" && (html.trim().startsWith("<") || html.includes("<table")));
                const hasValidTableHtml = !!(tableHtml && tableHtml.trim() && tableHtml.includes("<table"));
                const hasHtml = hasValidHtml || hasValidTableHtml;
                const blockKey = `${block.id}-${block.data?.markdown?.substring(0, 50)}`;
                const alreadyConverted = convertedBlocksRef.current.has(blockKey);
                // Convert if we have markdown but no valid HTML, and haven't converted this block yet
                return hasMarkdown && !hasHtml && !alreadyConverted;
            });
            if (blocksToConvert.length === 0) return;
            // Convert all blocks that need conversion
            const convertedBlocks = await Promise.all(blocksToConvert.map(async (block)=>{
                const blockKey = `${block.id}-${block.data?.markdown?.substring(0, 50)}`;
                convertedBlocksRef.current.add(blockKey);
                const markdown = block.data.markdown;
                // Check if markdown contains a table
                const tableDetection = detectMarkdownTable(markdown);
                let html;
                let isTable = false;
                let tableHtml = undefined;
                // First, try regular markdown conversion (this will convert tables to HTML if present)
                html = await convertMarkdownToHTML(markdown);
                // Check if the converted HTML contains a table
                if (html && html.includes("<table")) {
                    isTable = true;
                    // Extract the table HTML from the converted HTML
                    const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
                    if (tableMatch) {
                        tableHtml = tableMatch[0];
                    }
                } else if (tableDetection.isTable && tableDetection.tableMarkdown) {
                    // If regular conversion didn't produce a table but we detected one, try table-specific conversion
                    const convertedTableHtml = await markdownTableToHTML(tableDetection.tableMarkdown);
                    if (convertedTableHtml && convertedTableHtml.includes("<table")) {
                        isTable = true;
                        tableHtml = convertedTableHtml;
                        // Replace the table in the markdown with the converted table HTML
                        // This preserves other content while ensuring the table is properly converted
                        const tableMarkdownRegex = new RegExp(tableDetection.tableMarkdown.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 's');
                        // If markdown contains only the table, use just the table HTML
                        if (markdown.trim() === tableDetection.tableMarkdown.trim()) {
                            html = convertedTableHtml;
                        } else {
                            // Otherwise, keep the full HTML but extract table separately
                            html = html || await convertMarkdownToHTML(markdown);
                        }
                    }
                }
                // Build data object
                const blockData = {
                    ...block.data,
                    html: html,
                    markdown: block.data.markdown
                };
                // If it's a table, also save as tableHtml for proper rendering
                if (isTable) {
                    // Use extracted tableHtml if available, otherwise use the full html if it contains a table
                    blockData.tableHtml = tableHtml || (html.includes("<table") ? html : undefined);
                }
                return {
                    ...block,
                    data: blockData
                };
            }));
            // Update blocks if any were converted
            if (convertedBlocks.length > 0) {
                const updatedBlocks = blocks.map((block)=>{
                    const converted = convertedBlocks.find((cb)=>cb.id === block.id);
                    return converted || block;
                });
                // Use a timeout to avoid infinite loops
                setTimeout(()=>{
                    onChange(updatedBlocks);
                }, 0);
            }
        };
        convertBlocks();
    }, [
        blocks
    ]); // Only depend on blocks, not onChange
    // Helper function to detect markdown tables (copied from rich-content-editor.tsx)
    const detectMarkdownTable = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((markdown)=>{
        if (!markdown || typeof markdown !== "string") {
            return {
                isTable: false
            };
        }
        let normalizedMarkdown = markdown.trim();
        if (normalizedMarkdown.includes("<")) {
            normalizedMarkdown = normalizedMarkdown.replace(/<p[^>]*>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<br\s*\/?>/gi, '\n').replace(/<div[^>]*>/gi, '\n').replace(/<\/div>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
        }
        // Check for table row patterns
        const tableRowPattern = /\|\s*[^|]+\s*\|\s*[^|]+\s*\|/g;
        const allTableMatches = normalizedMarkdown.match(tableRowPattern) || [];
        // Single-line table detection
        if (allTableMatches.length >= 3 && normalizedMarkdown.split("\n").filter((l)=>l.trim()).length <= 3) {
            let tableText = normalizedMarkdown.trim();
            const separatorPattern = /\|\s*[-:]+\s*\|/;
            const hasSeparator = separatorPattern.test(tableText);
            if (hasSeparator) {
                const parts = tableText.split(separatorPattern);
                if (parts.length >= 2) {
                    const header = parts[0].trim();
                    const dataRows = parts.slice(1).join("").trim();
                    let headerRow = header;
                    if (!headerRow.startsWith("|")) headerRow = "| " + headerRow;
                    if (!headerRow.endsWith("|")) headerRow = headerRow + " |";
                    const sepCols = (headerRow.match(/\|/g) || []).length - 1;
                    const separator = "| " + Array(sepCols).fill("---").join(" | ") + " |";
                    const dataParts = dataRows.split(/\s*\|\s*\|\s*/).filter((p)=>p.trim() && p.includes("|"));
                    const dataRowsFormatted = dataParts.map((row)=>{
                        row = row.trim();
                        if (!row.startsWith("|")) row = "| " + row;
                        if (!row.endsWith("|")) row = row + " |";
                        return row;
                    });
                    const tableMarkdown = [
                        headerRow,
                        separator,
                        ...dataRowsFormatted
                    ].join("\n");
                    return {
                        isTable: true,
                        tableMarkdown
                    };
                }
            } else {
                const splitByBoundary = tableText.split(/\s*\|\s*\|\s*/).filter((p)=>p.trim() && p.includes("|"));
                if (splitByBoundary.length >= 2) {
                    const rows = splitByBoundary.map((row, idx)=>{
                        row = row.trim();
                        if (!row.startsWith("|")) row = "| " + row;
                        if (!row.endsWith("|")) row = row + " |";
                        return row;
                    });
                    const colCount = (rows[0].match(/\|/g) || []).length - 1;
                    const separator = "| " + Array(colCount).fill("---").join(" | ") + " |";
                    const tableMarkdown = [
                        rows[0],
                        separator,
                        ...rows.slice(1)
                    ].join("\n");
                    return {
                        isTable: true,
                        tableMarkdown
                    };
                }
            }
        }
        // Multi-line table detection
        const lines = normalizedMarkdown.split("\n");
        const tableLines = [];
        let inTable = false;
        let tableStartIndex = -1;
        for(let i = 0; i < lines.length; i++){
            const line = lines[i];
            const trimmed = line.trim();
            if (trimmed.startsWith("|") && trimmed.includes("|", 1)) {
                if (!inTable) {
                    inTable = true;
                    tableStartIndex = i;
                }
                tableLines.push(line);
            } else if (trimmed.match(/^\|[\s\-\|:]+\|$/)) {
                if (inTable) {
                    tableLines.push(line);
                }
            } else if (trimmed.match(/^\|[\s\-:]+\|$/)) {
                if (inTable) {
                    tableLines.push(line);
                }
            } else {
                if (inTable) {
                    break;
                }
            }
        }
        if (tableLines.length >= 2) {
            // More lenient detection: if we have a valid table structure (header + separator + at least one row),
            // consider it a table even if there's other content
            const hasSeparator = tableLines.some((line)=>line.trim().match(/^\|[\s\-\|:]+\|$/));
            const hasHeader = tableLines.length > 0 && tableLines[0].trim().startsWith("|");
            const hasDataRows = tableLines.length > (hasSeparator ? 2 : 1);
            // If we have a proper table structure (header, separator, data rows), it's a table
            // This allows tables to be detected even when mixed with other content
            if (hasHeader && hasDataRows && (hasSeparator || tableLines.length >= 2)) {
                const tableMarkdown = tableLines.join("\n");
                return {
                    isTable: true,
                    tableMarkdown
                };
            }
            // Fallback: if we have 3+ table lines, it's likely a table
            if (tableLines.length >= 3) {
                const tableMarkdown = tableLines.join("\n");
                return {
                    isTable: true,
                    tableMarkdown
                };
            }
        }
        return {
            isTable: false
        };
    }, []);
    // Helper to convert markdown table to HTML
    const markdownTableToHTML = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (markdown)=>{
        try {
            if (!markdown || !markdown.trim()) {
                return "";
            }
            const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
                allowDangerousHtml: true
            }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
                allowDangerousHtml: true
            }).process(markdown);
            let html = String(file);
            html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
            html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
            html = html.trim();
            if (html.includes("<table")) {
                const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
                if (tableMatch) {
                    return tableMatch[0];
                }
            }
            return html;
        } catch (error) {
            console.error("Error converting markdown table to HTML:", error);
            return "";
        }
    }, []);
    const handleBlockChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index, html)=>{
        const newBlocks = [
            ...blocks
        ];
        // Update the HTML content of the text block
        if (newBlocks[index].type === "text") {
            // Preserve all HTML formatting (bold, italic, font-size, font-family, colors, etc.)
            // TipTap generates HTML with inline styles that must be preserved
            // CRITICAL: Always save HTML so preview/view mode can render it
            newBlocks[index] = {
                ...newBlocks[index],
                data: {
                    ...newBlocks[index].data,
                    html: html,
                    // Keep existing markdown for backward compatibility, but HTML takes priority
                    markdown: newBlocks[index].data.markdown || ""
                }
            };
            // Debug: Log when content is updated
            if ("TURBOPACK compile-time truthy", 1) {
                console.log("[handleBlockChange] Updating text block:", {
                    blockId: newBlocks[index].id,
                    htmlLength: html.length,
                    hasMarkdown: !!newBlocks[index].data.markdown,
                    htmlPreview: html.substring(0, 200)
                });
            }
            onChange(newBlocks);
        }
    }, [
        blocks,
        onChange
    ]);
    const handleTableBlockChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index, payload)=>{
        const newBlocks = [
            ...blocks
        ];
        if (newBlocks[index].type === "table") {
            newBlocks[index] = {
                ...newBlocks[index],
                data: {
                    ...newBlocks[index].data,
                    html: payload.html,
                    tableHtml: payload.html,
                    markdown: payload.markdown
                }
            };
            onChange(newBlocks);
        }
    }, [
        blocks,
        onChange
    ]);
    const handleMoveBlock = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index, direction)=>{
        const newBlocks = [
            ...blocks
        ];
        const targetIndex = direction === "up" ? index - 1 : index + 1;
        if (targetIndex >= 0 && targetIndex < newBlocks.length) {
            // Swap blocks by moving the block to the target position
            const [movedBlock] = newBlocks.splice(index, 1);
            newBlocks.splice(targetIndex, 0, movedBlock);
            // Update order values to match new positions
            newBlocks.forEach((block, idx)=>{
                block.order = idx;
            });
            onChange(newBlocks);
        }
    }, [
        blocks,
        onChange
    ]);
    const handleRemoveBlock = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index)=>{
        const newBlocks = blocks.filter((_, i)=>i !== index);
        onChange(newBlocks);
    }, [
        blocks,
        onChange
    ]);
    const handleInsertPerAnswerPlaceholder = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        // Check if a per-answer explanations block already exists
        const existingPerAnswerBlock = blocks.find((block)=>block.type === "per-answer-explanation" && block.data?.allChoices === true);
        if (existingPerAnswerBlock) {
            // Block already exists, don't add another
            return;
        }
        // Add a single block that contains all per-answer explanations
        const newBlock = {
            id: `per-answer-all-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: "per-answer-explanation",
            order: blocks.length,
            data: {
                placeholder: true,
                isPerAnswerExplanation: true,
                allChoices: true
            }
        };
        onChange([
            ...blocks,
            newBlock
        ]);
    }, [
        blocks,
        choices,
        onChange
    ]);
    const handlePerAnswerBlockChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((choiceLabel, html)=>{
        // Preserve existing block IDs when converting HTML back to blocks
        const existingBlocks = perAnswerExplanations[choiceLabel] || [];
        const newBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["htmlToBlocks"])(html, existingBlocks);
        // Ensure HTML is saved in each block's data
        const blocksWithHtml = newBlocks.map((block)=>{
            if (block.type === "text") {
                return {
                    ...block,
                    data: {
                        ...block.data,
                        html: html,
                        // Preserve markdown if it exists, otherwise extract from HTML
                        markdown: block.data?.markdown || ""
                    }
                };
            }
            return block;
        });
        onPerAnswerExplanationChange(choiceLabel, blocksWithHtml);
    }, [
        onPerAnswerExplanationChange,
        perAnswerExplanations
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "space-y-1",
        onClick: (e)=>{
            const target = e.target;
            if (target.closest('[data-explanation-block]')) return;
            if (target.closest('[contenteditable]') || target.closest('button') || target.closest('input')) return;
            if (target === e.currentTarget) onSectionChange("explanation");
        },
        children: [
            blocks.map((block, index)=>{
                const isPerAnswerPlaceholder = block.type === "per-answer-explanation";
                const isAllChoicesBlock = isPerAnswerPlaceholder && block.data?.allChoices === true;
                const isActive = isAllChoicesBlock ? activeSection === "per-answer-all" : activeSection === `explanation-block-${block.id}`;
                if (block.type === "image" || block.type === "images") {
                    const images = Array.isArray(block.data?.images) ? block.data.images : [];
                    const blockActiveSection = `explanation-block-${block.id}`;
                    const isImageBlockActive = activeSection === blockActiveSection;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        "data-explanation-block": true,
                        className: `border bg-card dark:bg-gray-800 !py-0 !px-0 !gap-0 ${isImageBlockActive ? "border-primary ring-2 ring-primary dark:border-blue-500 dark:ring-blue-500" : "border-border/30 dark:border-gray-700"}`,
                        style: {
                            padding: 0
                        },
                        onClick: (e)=>{
                            e.stopPropagation();
                            onSectionChange(blockActiveSection);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between px-2 pt-1 pb-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                        className: "text-xs text-muted-foreground dark:text-gray-300",
                                        children: "Image Block"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1050,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: ()=>handleMoveBlock(index, "up"),
                                                disabled: index === 0,
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1062,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1054,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: ()=>handleMoveBlock(index, "down"),
                                                disabled: index === blocks.length - 1,
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1072,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1064,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: ()=>handleRemoveBlock(index),
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1081,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1074,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1053,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1049,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "px-2 pb-2 space-y-2",
                                children: images.length > 0 ? images.map((img, imgIdx)=>img?.url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                        src: img.url,
                                        alt: img.alt || `Diagram ${imgIdx + 1}`,
                                        className: "max-w-full rounded-lg border border-border dark:border-gray-700"
                                    }, img.id || `${block.id}-${imgIdx}`, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1089,
                                        columnNumber: 23
                                    }, this) : null) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground dark:text-gray-400 py-4 text-center",
                                    children: "No image loaded"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                    lineNumber: 1098,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1085,
                                columnNumber: 15
                            }, this)
                        ]
                    }, block.id, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                        lineNumber: 1035,
                        columnNumber: 13
                    }, this);
                }
                if (isAllChoicesBlock) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        "data-explanation-block": true,
                        className: `border-2 bg-card dark:bg-gray-800 ${isActive ? "border-primary ring-2 ring-primary dark:border-blue-500 dark:ring-blue-500" : "border-dashed border-border/50 dark:border-gray-700"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                className: "h-4 w-4 text-primary dark:text-blue-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1118,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                                className: "text-sm font-semibold text-foreground dark:text-gray-100",
                                                children: "Per-Answer Explanations"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1119,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1117,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    handleMoveBlock(index, "up");
                                                },
                                                disabled: index === 0,
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1135,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1124,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    handleMoveBlock(index, "down");
                                                },
                                                disabled: index === blocks.length - 1,
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1148,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1137,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    handleRemoveBlock(index);
                                                },
                                                className: "h-6 w-6 p-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                    lineNumber: 1160,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1150,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1123,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1116,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: choices.map((choice)=>{
                                    const perAnswerBlocks = perAnswerExplanations[choice.label] || [];
                                    const isPerAnswerActive = activeSection === `per-answer-${choice.label}` && activePerAnswerLabel === choice.label;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        "data-explanation-block": true,
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            onSectionChange(`per-answer-${choice.label}`, choice.label);
                                        },
                                        className: `rounded-lg border ${isPerAnswerActive ? "border-primary ring-2 ring-primary dark:border-blue-500 dark:ring-blue-500" : "border-border/30 dark:border-gray-700 bg-muted/10 dark:bg-gray-800/30"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: "font-bold text-foreground dark:text-gray-100",
                                                        children: [
                                                            "Option ",
                                                            choice.label,
                                                            ":"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                        lineNumber: 1182,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: `text-xs font-semibold px-2 py-0.5 rounded ${choice.correct ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950" : "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950"}`,
                                                        children: choice.correct ? "Correct" : "Incorrect"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                        lineNumber: 1183,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-muted-foreground dark:text-gray-300",
                                                        children: choice.text
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                        lineNumber: 1188,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1181,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                blocks: perAnswerBlocks,
                                                onChange: (html)=>handlePerAnswerBlockChange(choice.label, html),
                                                onBlocksChange: (updatedBlocks)=>{
                                                    onPerAnswerExplanationChange(choice.label, updatedBlocks);
                                                },
                                                editorRef: (editor)=>{
                                                    editorRefs.perAnswer.current[choice.label] = editor;
                                                    if (editor) {
                                                        // Set up focus handler
                                                        editor.on("focus", ()=>{
                                                            onSectionChange(`per-answer-${choice.label}`, choice.label);
                                                        });
                                                    }
                                                },
                                                placeholder: `Enter explanation for option ${choice.label}...`,
                                                className: ""
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1190,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, choice.label, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                        lineNumber: 1170,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1164,
                                columnNumber: 15
                            }, this)
                        ]
                    }, block.id, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                        lineNumber: 1109,
                        columnNumber: 13
                    }, this);
                }
                // Regular text block or table block
                // Only use actual HTML, not markdown (markdown should be converted separately)
                const blockHtml = block.data?.html || block.data?.tableHtml || (block.type === "table" ? "" : "<p></p>");
                const blockMarkdown = block.data?.markdown || "";
                const blockActiveSection = `explanation-block-${block.id}`;
                const isTextBlockActive = activeSection === blockActiveSection;
                // Check if this is a table block OR if text block contains a markdown table
                const isTableBlock = block.type === "table";
                const hasTableInHtml = blockHtml && typeof blockHtml === "string" && blockHtml.includes("<table");
                const hasTableHtml = block.data?.tableHtml && block.data.tableHtml.includes("<table");
                // Extract table HTML from blockHtml if it contains a table mixed with other content
                let extractedTableHtml = undefined;
                if (hasTableInHtml && blockHtml.includes("<table")) {
                    const tableMatch = blockHtml.match(/<table[\s\S]*?<\/table>/i);
                    if (tableMatch) {
                        extractedTableHtml = tableMatch[0];
                    }
                }
                // Check if text block contains markdown table
                let detectedTable = {
                    isTable: false
                };
                let shouldRenderAsTable = isTableBlock || hasTableInHtml || hasTableHtml;
                // Check if block contains content other than just the table
                let hasContentOutsideTable = false;
                if (blockHtml && hasTableInHtml && extractedTableHtml) {
                    // Remove the table from HTML to check if there's other content
                    const contentWithoutTable = blockHtml.replace(/<table[\s\S]*?<\/table>/gi, '').trim();
                    // Remove empty paragraphs and whitespace
                    const cleanedContent = contentWithoutTable.replace(/<p[^>]*>\s*<\/p>/gi, '').replace(/<div[^>]*>\s*<\/div>/gi, '').replace(/&nbsp;/g, ' ').trim();
                    hasContentOutsideTable = cleanedContent.length > 0;
                }
                if (!shouldRenderAsTable && block.type === "text") {
                    // Extract markdown from HTML if needed
                    let contentToCheck = blockMarkdown;
                    if (!contentToCheck || contentToCheck.trim().length < 10) {
                        contentToCheck = blockHtml.replace(/<p[^>]*>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<br\s*\/?>/gi, '\n').replace(/<div[^>]*>/gi, '\n').replace(/<\/div>/gi, '\n').replace(/&nbsp;/gi, ' ').replace(/<[^>]+>/g, '').replace(/\n\n+/g, '\n').trim();
                    }
                    detectedTable = detectMarkdownTable(contentToCheck);
                    shouldRenderAsTable = detectedTable.isTable;
                    // If markdown has a table, check if there's content outside the table
                    if (detectedTable.isTable && detectedTable.tableMarkdown && blockMarkdown) {
                        const markdownWithoutTable = blockMarkdown.replace(new RegExp(detectedTable.tableMarkdown.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 's'), '').trim();
                        hasContentOutsideTable = markdownWithoutTable.length > 0;
                    }
                    console.log("[ExplanationBlockEditor] Text block analysis:", {
                        blockId: block.id,
                        blockType: block.type,
                        hasMarkdown: !!blockMarkdown,
                        hasHtml: !!blockHtml,
                        htmlContainsTable: hasTableInHtml,
                        contentToCheckLength: contentToCheck.length,
                        detectedTable,
                        shouldRenderAsTable,
                        hasContentOutsideTable,
                        contentPreview: contentToCheck.substring(0, 300)
                    });
                }
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    "data-explanation-block": true,
                    className: `border bg-card dark:bg-gray-800 !py-0 !px-0 !gap-0 cursor-pointer ${isTextBlockActive ? "border-primary ring-2 ring-primary dark:border-blue-500 dark:ring-blue-500" : "border-border/30 dark:border-gray-700"}`,
                    style: {
                        padding: 0
                    },
                    onClick: (e)=>{
                        e.stopPropagation();
                        onSectionChange(blockActiveSection);
                        const target = e.target;
                        if (!target.closest("button")) {
                            const editor = textBlockEditorRefs.current[block.id];
                            if (editor) setTimeout(()=>editor.chain().focus().run(), 0);
                        }
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between px-2 pt-1 pb-0.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    className: "text-xs text-muted-foreground dark:text-gray-300",
                                    children: block.type === "table" ? "Table Block" : block.type === "text" ? "Text Block" : "Content Block"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                    lineNumber: 1316,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>handleMoveBlock(index, "up"),
                                            disabled: index === 0,
                                            className: "h-6 w-6 p-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1328,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                            lineNumber: 1320,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>handleMoveBlock(index, "down"),
                                            disabled: index === blocks.length - 1,
                                            className: "h-6 w-6 p-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1338,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                            lineNumber: 1330,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>handleRemoveBlock(index),
                                            className: "h-6 w-6 p-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                                lineNumber: 1347,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                            lineNumber: 1340,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                    lineNumber: 1319,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                            lineNumber: 1315,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            onClick: (e)=>{
                                e.stopPropagation();
                                onSectionChange(blockActiveSection);
                                const editor = textBlockEditorRefs.current[block.id];
                                if (editor) {
                                    setTimeout(()=>editor.chain().focus().run(), 0);
                                }
                            },
                            className: "px-2 pb-1",
                            children: shouldRenderAsTable && !hasContentOutsideTable ? // Block contains ONLY a table - use table editor
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(TableBlockEditor, {
                                blockId: block.id,
                                blockHtml: extractedTableHtml || block.data?.tableHtml || blockHtml,
                                detectedTable: detectedTable,
                                onTableChange: (payload)=>{
                                    if (block.type === "table") {
                                        handleTableBlockChange(index, payload);
                                    } else {
                                        // Keep as text block, update HTML with table content
                                        const newBlocks = [
                                            ...blocks
                                        ];
                                        newBlocks[index] = {
                                            ...newBlocks[index],
                                            type: "text",
                                            data: {
                                                ...newBlocks[index].data,
                                                html: payload.html,
                                                markdown: payload.markdown || detectedTable.tableMarkdown || blockMarkdown,
                                                tableHtml: payload.html
                                            }
                                        };
                                        onChange(newBlocks);
                                    }
                                },
                                editorRef: (editor)=>{
                                    textBlockEditorRefs.current[block.id] = editor;
                                    if (editor) {
                                        editor.on("focus", ()=>{
                                            onSectionChange(blockActiveSection);
                                        });
                                    }
                                }
                            }, `table-${block.id}`, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1364,
                                columnNumber: 17
                            }, this) : shouldRenderAsTable && hasContentOutsideTable ? // Block contains text AND table - use RichTextEditor to show full content
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                content: blockHtml || blockMarkdown || "",
                                onChange: (html)=>{
                                    const newBlocks = [
                                        ...blocks
                                    ];
                                    newBlocks[index] = {
                                        ...newBlocks[index],
                                        data: {
                                            ...newBlocks[index].data,
                                            html: html,
                                            markdown: blockMarkdown,
                                            // Extract and save table HTML if present
                                            ...html.includes("<table") ? {
                                                tableHtml: html.match(/<table[\s\S]*?<\/table>/i)?.[0] || html
                                            } : {}
                                        }
                                    };
                                    onChange(newBlocks);
                                },
                                editorRef: (editor)=>{
                                    textBlockEditorRefs.current[block.id] = editor;
                                    if (editor) {
                                        editor.on("focus", ()=>{
                                            onSectionChange(blockActiveSection);
                                        });
                                    }
                                },
                                placeholder: "Enter explanation content with tables...",
                                className: ""
                            }, `rich-text-${block.id}`, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1399,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(TextBlockEditor, {
                                blockId: block.id,
                                blockHtml: blockHtml,
                                blockMarkdown: blockMarkdown,
                                onChange: (html)=>handleBlockChange(index, html),
                                editorRef: (editor)=>{
                                    textBlockEditorRefs.current[block.id] = editor;
                                    if (editor) {
                                        // Set up focus handler
                                        editor.on("focus", ()=>{
                                            onSectionChange(blockActiveSection);
                                        });
                                    }
                                },
                                placeholder: "Enter explanation text...",
                                className: ""
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                                lineNumber: 1430,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                            lineNumber: 1351,
                            columnNumber: 13
                        }, this)
                    ]
                }, block.id, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                    lineNumber: 1298,
                    columnNumber: 11
                }, this);
            }),
            blocks.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center py-8 text-muted-foreground dark:text-gray-400 text-sm border border-dashed rounded-lg border-border dark:border-gray-700 bg-card dark:bg-gray-800 cursor-pointer hover:bg-muted/50 dark:hover:bg-gray-700/50 transition-colors",
                onClick: ()=>{
                    onSectionChange("explanation");
                },
                children: "No explanation content. Use the toolbar above to add text blocks or per-answer explanations."
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
                lineNumber: 1454,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx",
        lineNumber: 1013,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>MetadataModal
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/select.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function MetadataModal({ isOpen, onClose, onSave, initialMetadata }) {
    const [systemId, setSystemId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialMetadata?.systemId || "");
    const [topicId, setTopicId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialMetadata?.topicId || "");
    const [subtopicId, setSubtopicId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialMetadata?.subtopicId || "");
    const [subject, setSubject] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialMetadata?.subject || "");
    const [tags, setTags] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialMetadata?.tags?.join(", ") || "");
    const systemsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"](), []);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"](), []);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"](), []);
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loadingChapters, setLoadingChapters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingTopics, setLoadingTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingSubtopics, setLoadingSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Reset form when modal opens/closes or initialMetadata changes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isOpen) {
            setSystemId(initialMetadata?.systemId || "");
            setTopicId(initialMetadata?.topicId || "");
            setSubtopicId(initialMetadata?.subtopicId || "");
            setSubject(initialMetadata?.subject || "");
            setTags(initialMetadata?.tags?.join(", ") || "");
        }
    }, [
        isOpen,
        initialMetadata
    ]);
    // Load all chapters when modal opens (section derived from chapter at backend)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isOpen) {
            setLoadingChapters(true);
            systemsService.getSystems({
                status: "ACTIVE",
                listAll: true
            }).then((response)=>{
                const data = Array.isArray(response) ? response : response?.data || [];
                setSystems(data);
            }).catch(()=>setSystems([])).finally(()=>setLoadingChapters(false));
        }
    }, [
        isOpen,
        systemsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isOpen && systemId) {
            setLoadingTopics(true);
            topicsService.getTopics({
                systemId,
                status: "ACTIVE",
                listAll: true
            }).then((response)=>{
                const data = Array.isArray(response) ? response : response?.data || [];
                setTopics(data);
            }).catch(()=>setTopics([])).finally(()=>setLoadingTopics(false));
        } else {
            setTopics([]);
            setTopicId("");
            setSubtopics([]);
            setSubtopicId("");
        }
    }, [
        isOpen,
        systemId,
        topicsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (isOpen && topicId) {
            setLoadingSubtopics(true);
            subtopicsService.getSubtopics({
                topicId,
                status: "ACTIVE",
                listAll: true
            }).then((response)=>{
                const data = Array.isArray(response) ? response : response?.data || [];
                setSubtopics(data);
            }).catch(()=>setSubtopics([])).finally(()=>setLoadingSubtopics(false));
        } else {
            setSubtopics([]);
            setSubtopicId("");
        }
    }, [
        isOpen,
        topicId,
        subtopicsService
    ]);
    const handleSave = ()=>{
        const parsedTags = tags.split(",").map((t)=>t.trim()).filter((t)=>t);
        onSave({
            systemId: systemId || undefined,
            topicId: topicId || undefined,
            subtopicId: subtopicId || undefined,
            subject: subject || undefined,
            tags: parsedTags.length > 0 ? parsedTags : undefined
        });
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "max-w-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        children: "Question Metadata"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "space-y-4 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    className: "text-sm font-semibold",
                                    children: "System *"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                    value: systemId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                    onValueChange: (v)=>{
                                        const next = v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v;
                                        setSystemId(next);
                                        setTopicId("");
                                        setSubtopicId("");
                                    },
                                    disabled: loadingChapters,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none [&>span]:line-clamp-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                placeholder: "Select System..."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                lineNumber: 155,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 154,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            position: "popper",
                                            className: "w-[var(--radix-select-trigger-width)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                    className: "text-muted-foreground",
                                                    children: "Select System..."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 17
                                                }, this),
                                                systems.map((system)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                        value: system.id,
                                                        children: system.name
                                                    }, system.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                        lineNumber: 162,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 157,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 142,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    className: "text-sm font-semibold",
                                    children: "Topic *"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                    value: topicId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                    onValueChange: (v)=>{
                                        const next = v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v;
                                        setTopicId(next);
                                        setSubtopicId("");
                                    },
                                    disabled: loadingTopics || !systemId,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none [&>span]:line-clamp-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                placeholder: "Select Topic..."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                lineNumber: 182,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 181,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            position: "popper",
                                            className: "w-[var(--radix-select-trigger-width)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                    className: "text-muted-foreground",
                                                    children: "Select Topic..."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 17
                                                }, this),
                                                topics.map((topic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                        value: topic.id,
                                                        children: topic.name
                                                    }, topic.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 172,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    className: "text-sm font-semibold",
                                    children: "Subtopic *"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                    value: subtopicId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                    onValueChange: (v)=>setSubtopicId(v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v),
                                    disabled: loadingSubtopics || !topicId,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none [&>span]:line-clamp-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                placeholder: "Select Subtopic..."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                lineNumber: 207,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 206,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            position: "popper",
                                            className: "w-[var(--radix-select-trigger-width)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                    className: "text-muted-foreground",
                                                    children: "Select Subtopic..."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 17
                                                }, this),
                                                subtopics.map((subtopic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                        value: subtopic.id,
                                                        children: subtopic.name
                                                    }, subtopic.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                                        lineNumber: 214,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                            lineNumber: 209,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    className: "text-sm font-semibold",
                                    children: "Tags"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 223,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: tags,
                                    onChange: (e)=>setTags(e.target.value),
                                    placeholder: "e.g., CAH, Enzyme deficiency",
                                    className: "w-full mt-1 px-3 py-2 text-sm rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                                    lineNumber: 224,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 222,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                    lineNumber: 141,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            onClick: onClose,
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 235,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleSave,
                            children: "Save"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                            lineNumber: 238,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
                    lineNumber: 234,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
            lineNumber: 136,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx",
        lineNumber: 135,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>EditablePreview
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
function EditablePreview({ blocks, perAnswerExplanations, choices, onChange, onPerAnswerChange }) {
    // Sync blocks with parent - when blocks change externally, update local state
    const [localBlocks, setLocalBlocks] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(blocks);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLocalBlocks(blocks);
    }, [
        blocks
    ]);
    const handleBlockChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index, html)=>{
        const newBlocks = [
            ...localBlocks
        ];
        if (newBlocks[index] && newBlocks[index].type === "text") {
            const updatedBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["htmlToBlocks"])(html, [
                newBlocks[index]
            ]);
            newBlocks[index] = updatedBlocks[0];
            setLocalBlocks(newBlocks);
            onChange(newBlocks);
        }
    }, [
        localBlocks,
        onChange
    ]);
    const handlePerAnswerBlockChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((choiceLabel, html)=>{
        const existingBlocks = perAnswerExplanations[choiceLabel] || [];
        const newBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["htmlToBlocks"])(html, existingBlocks);
        onPerAnswerChange(choiceLabel, newBlocks);
    }, [
        perAnswerExplanations,
        onPerAnswerChange
    ]);
    // Group blocks - separate text blocks from per-answer explanation blocks
    const textBlocks = localBlocks.filter((b)=>b.type === "text");
    const perAnswerBlock = localBlocks.find((b)=>b.type === "per-answer-explanation" && b.data?.allChoices === true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            textBlocks.map((block, index)=>{
                const originalIndex = localBlocks.findIndex((b)=>b.id === block.id);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "border-b border-border/30 pb-4 last:border-0 last:pb-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        content: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTML"])([
                            block
                        ]),
                        onChange: (html)=>handleBlockChange(originalIndex, html),
                        placeholder: "Enter explanation text...",
                        className: ""
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                        lineNumber: 67,
                        columnNumber: 13
                    }, this)
                }, block.id, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                    lineNumber: 66,
                    columnNumber: 11
                }, this);
            }),
            perAnswerBlock && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "border-t border-border/50 pt-4 mt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mb-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h4", {
                            className: "text-sm font-semibold",
                            children: "Per-Answer Explanations"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                            lineNumber: 81,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: choices.map((choice)=>{
                            const perAnswerBlocks = perAnswerExplanations[choice.label] || [];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "border border-border/30 rounded-lg p-3 bg-muted/10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-foreground",
                                                children: [
                                                    "Option ",
                                                    choice.label,
                                                    ":"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                                lineNumber: 89,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: `text-xs font-semibold px-2 py-0.5 rounded ${choice.correct ? "text-green-600 bg-green-50 dark:bg-green-950" : "text-red-600 bg-red-50 dark:bg-red-950"}`,
                                                children: choice.correct ? "Correct" : "Incorrect"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                                lineNumber: 90,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-muted-foreground",
                                                children: choice.text
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                                lineNumber: 95,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                        lineNumber: 88,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        blocks: perAnswerBlocks,
                                        onChange: (html)=>handlePerAnswerBlockChange(choice.label, html),
                                        placeholder: `Enter explanation for option ${choice.label}...`,
                                        className: ""
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                        lineNumber: 97,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, choice.label, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                                lineNumber: 87,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, this),
            localBlocks.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center py-8 text-muted-foreground text-sm",
                children: "No content. Add content blocks in the explanation editor above."
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
                lineNumber: 111,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionEditor
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/input.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/RichTextEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$UnifiedToolbar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/UnifiedToolbar.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ImageUploadModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/ImageUploadModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$LinkModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/LinkModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ExplanationBlockEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/ExplanationBlockEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$MetadataModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/MetadataModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$EditablePreview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/EditablePreview.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/stem-blocks-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/PerAnswerExplanationEditor.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye-off.js [ssr] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/plus.js [ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/resolve-creator-metadata.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/alert-dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/select.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$UnifiedToolbar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ImageUploadModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$LinkModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ExplanationBlockEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$MetadataModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$EditablePreview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$UnifiedToolbar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ImageUploadModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$LinkModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ExplanationBlockEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$MetadataModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$EditablePreview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
;
;
;
function QuestionEditor({ initialData, onSave, onCancel, onPreviewModeChange, isSavingExternal = false, saveBusyLabel }) {
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const [stemBlocks, setStemBlocks] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["normalizeStemBlocksForDisplay"])(initialData?.stem || []));
    const [choices, setChoices] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialData?.choices || []);
    const [perAnswerExplanations, setPerAnswerExplanations] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialData?.perAnswerExplanations || {});
    // Initialize main explanation blocks - convert from HTML if needed
    const [mainExplanationBlocks, setMainExplanationBlocks] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(()=>{
        if (initialData?.mainExplanation && initialData.mainExplanation.length > 0) {
            return initialData.mainExplanation;
        }
        // If no blocks but we have HTML content, convert it
        return [];
    });
    const [metadata, setMetadata] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialData?.metadata || {});
    const [tagsInputValue, setTagsInputValue] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(Array.isArray(initialData?.metadata?.tags) ? initialData.metadata.tags.join(", ") : "");
    const [subjectEditName, setSubjectEditName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [productEditName, setProductEditName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [systemEditName, setSystemEditName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [topicEditName, setTopicEditName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [subtopicEditName, setSubtopicEditName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [addMetaContext, setAddMetaContext] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [addMetaName, setAddMetaName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [addMetaProductId, setAddMetaProductId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [addMetaError, setAddMetaError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [addMetaLoading, setAddMetaLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [alreadyExistsMessage, setAlreadyExistsMessage] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [questionId, setQuestionId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [activePerAnswerLabel, setActivePerAnswerLabel] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [showImageModal, setShowImageModal] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [showLinkModal, setShowLinkModal] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [showMetadataModal, setShowMetadataModal] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [isPreviewMode, setIsPreviewMode] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [previewSelectedAnswer, setPreviewSelectedAnswer] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    // Notify parent when preview mode changes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        onPreviewModeChange?.(isPreviewMode);
    }, [
        isPreviewMode,
        onPreviewModeChange
    ]);
    // Listen for exit preview mode event from parent header
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleExitPreview = ()=>{
            setIsPreviewMode(false);
            onPreviewModeChange?.(false);
        };
        window.addEventListener("exitPreviewMode", handleExitPreview);
        return ()=>{
            window.removeEventListener("exitPreviewMode", handleExitPreview);
        };
    }, [
        onPreviewModeChange
    ]);
    const [imageModalContext, setImageModalContext] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [showPerAnswerExplanations, setShowPerAnswerExplanations] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [expandedChoices, setExpandedChoices] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const stemEditorRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const explanationEditorRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const perAnswerEditorRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({});
    const textBlockEditorRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({});
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"]();
    const productsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductsService"]();
    const systemsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"]();
    const topicsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"]();
    const subtopicsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"]();
    const categoriesService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CategoriesService"]();
    // State for metadata names - initialize from initialData if available
    const [sectionName, setSectionName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [systemName, setSystemName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(typeof initialData?.metadata?.system === "string" ? initialData.metadata.system : initialData?.metadata?.system?.name || "");
    const [topicName, setTopicName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [categoryName, setCategoryName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    // State for editable metadata dropdowns
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [chapters, setSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const parsedHierarchyResolved = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [showTagsDropdown, setShowTagsDropdown] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingProducts, setLoadingProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingSystems, setLoadingSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingTopics, setLoadingTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingSubtopics, setLoadingSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingCategories, setLoadingCategories] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Track if metadata names have been fetched
    const [metadataNamesFetched, setMetadataNamesFetched] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Load categories on mount
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingCategories(true);
        categoriesService.getCategories({
            status: "ACTIVE"
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setCategories(data);
        }).catch(()=>setCategories([])).finally(()=>setLoadingCategories(false));
    }, []);
    // Reset auto-match when a different parsed question is loaded
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        parsedHierarchyResolved.current = false;
    }, [
        initialData?.metadata?.questionId
    ]);
    // Populate hierarchy text fields from parsed DOCX/Markdown metadata
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const m = initialData?.metadata;
        if (!m) return;
        if (m.subject) {
            setSubjectEditName((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.subject));
            setCategoryName((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.subject));
        }
        if (m.parsedProductName) setProductEditName((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.parsedProductName));
        if (m.parsedTopicName) setTopicEditName((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.parsedTopicName));
        if (m.parsedSubtopicName) setSubtopicEditName((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.parsedSubtopicName));
        if (m.parsedMcqTitle && !m.title) {
            setMetadata((prev)=>({
                    ...prev,
                    title: m.parsedMcqTitle
                }));
        } else if (m.title && !metadata.title) {
            setMetadata((prev)=>({
                    ...prev,
                    title: m.title
                }));
        }
        if (m.categoryId || m.productId || m.systemId || m.topicId || m.subtopicId) {
            setMetadata((prev)=>({
                    ...prev,
                    categoryId: m.categoryId || prev.categoryId,
                    productId: m.productId || prev.productId,
                    systemId: m.systemId || prev.systemId,
                    topicId: m.topicId || prev.topicId,
                    subtopicId: m.subtopicId || prev.subtopicId
                }));
        }
    }, [
        initialData?.metadata
    ]);
    // Resolve parsed hierarchy names to DB IDs (dropdowns)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const m = initialData?.metadata;
        if (!m || parsedHierarchyResolved.current) return;
        if (!categories.length || !products.length || !chapters.length) return;
        const hasParsedNames = m.subject || m.parsedProductName || typeof m.system === "string" && m.system || m.parsedTopicName || m.parsedSubtopicName;
        if (!hasParsedNames) return;
        if (m.categoryId && m.systemId && m.topicId) {
            parsedHierarchyResolved.current = true;
            return;
        }
        let cancelled = false;
        (async ()=>{
            const match = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["runAutoMatch"])({
                parsedCategory: m.parsedCategoryName || m.subject,
                parsedProduct: m.parsedProductName,
                parsedSystem: typeof m.system === "string" ? m.system : undefined,
                parsedTopic: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.parsedTopicName),
                parsedSubtopic: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(m.parsedSubtopicName)
            }, chapters, {
                products,
                categories,
                getTopicsForSystem: async (systemId)=>{
                    const response = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    return Array.isArray(response) ? response : response?.data || [];
                },
                getSubtopicsForTopic: async (topicId)=>{
                    const response = await subtopicsService.getSubtopics({
                        topicId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    return Array.isArray(response) ? response : response?.data || [];
                }
            });
            if (cancelled) return;
            parsedHierarchyResolved.current = true;
            if (match.categoryId || match.productId || match.systemId || match.topicId || match.subtopicId) {
                setMetadata((prev)=>({
                        ...prev,
                        categoryId: match.categoryId || prev.categoryId,
                        productId: match.productId || prev.productId,
                        systemId: match.systemId || prev.systemId,
                        topicId: match.topicId || prev.topicId,
                        subtopicId: match.subtopicId || prev.subtopicId,
                        productTagId: match.categoryId || prev.productTagId,
                        productTagIds: match.categoryId ? [
                            match.categoryId
                        ] : prev.productTagIds
                    }));
            }
        })();
        return ()=>{
            cancelled = true;
        };
    }, [
        initialData?.metadata,
        categories,
        products,
        chapters,
        topicsService,
        subtopicsService
    ]);
    // Load products on mount for creating new systems
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingProducts(true);
        productsService.getProducts({
            status: "ACTIVE"
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setProducts(data);
        }).catch(()=>setProducts([])).finally(()=>setLoadingProducts(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const parsedCategoryName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(initialData?.metadata?.subject);
    const parsedProductName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(initialData?.metadata?.parsedProductName);
    const parsedSystemName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(typeof initialData?.metadata?.system === "string" ? initialData.metadata.system : initialData?.metadata?.system);
    const parsedTopicName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(initialData?.metadata?.parsedTopicName);
    const parsedSubtopicName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(initialData?.metadata?.parsedSubtopicName);
    const resolveSelectLabel = (selectedId, list, parsedName, placeholder)=>{
        if (selectedId) {
            const item = list.find((entry)=>entry.id === selectedId);
            if (item?.name) return item.name;
        }
        return parsedName || placeholder;
    };
    const defaultAddMetaName = (editName, parsedName)=>editName.trim() || parsedName.trim();
    // Keep editable names in sync with current selections (preserve parsed names when unmatched)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const selectedId = metadata.categoryId || metadata.productTagId || metadata.productTagIds && metadata.productTagIds[0];
        if (selectedId) {
            const cat = categories.find((t)=>t.id === selectedId);
            setSubjectEditName(cat?.name || parsedCategoryName);
        } else {
            setSubjectEditName(parsedCategoryName);
        }
    }, [
        metadata.categoryId,
        metadata.productTagId,
        metadata.productTagIds,
        categories,
        parsedCategoryName
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.productId) {
            const product = products.find((p)=>p.id === metadata.productId);
            setProductEditName(product?.name || parsedProductName);
        } else {
            setProductEditName(parsedProductName);
        }
    }, [
        metadata.productId,
        products,
        parsedProductName
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.systemId) {
            const chapter = chapters.find((c)=>c.id === metadata.systemId);
            setSystemEditName(chapter?.name || parsedSystemName);
        } else {
            setSystemEditName(parsedSystemName);
        }
    }, [
        metadata.systemId,
        chapters,
        parsedSystemName
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.topicId) {
            const topic = topics.find((t)=>t.id === metadata.topicId);
            setTopicEditName(topic?.name || parsedTopicName);
        } else {
            setTopicEditName(parsedTopicName);
        }
    }, [
        metadata.topicId,
        topics,
        parsedTopicName
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.subtopicId) {
            const subtopic = subtopics.find((s)=>s.id === metadata.subtopicId);
            setSubtopicEditName(subtopic?.name || parsedSubtopicName);
        } else {
            setSubtopicEditName(parsedSubtopicName);
        }
    }, [
        metadata.subtopicId,
        subtopics,
        parsedSubtopicName
    ]);
    // Close tags dropdown when clicking outside
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleClickOutside = (event)=>{
            const target = event.target;
            if (!target.closest('.tags-dropdown-container')) {
                setShowTagsDropdown(false);
            }
        };
        if (showTagsDropdown) {
            document.addEventListener('mousedown', handleClickOutside);
            return ()=>document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [
        showTagsDropdown
    ]);
    // Load chapters on mount (no longer dependent on System selection)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingSystems(true);
        systemsService.getSystems({
            status: "ACTIVE",
            listAll: true
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setSystems(data);
        }).catch(()=>setSystems([])).finally(()=>setLoadingSystems(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // Load topics when chapter changes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.systemId) {
            setLoadingTopics(true);
            topicsService.getTopics({
                systemId: metadata.systemId,
                status: "ACTIVE"
            }).then((response)=>{
                const data = Array.isArray(response) ? response : response?.data || [];
                setTopics(data);
            }).catch(()=>setTopics([])).finally(()=>setLoadingTopics(false));
        } else {
            setTopics([]);
        }
    }, [
        metadata.systemId
    ]);
    // Load subtopics when topic changes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (metadata.topicId) {
            setLoadingSubtopics(true);
            subtopicsService.getSubtopics({
                topicId: metadata.topicId,
                status: "ACTIVE",
                listAll: true
            }).then((response)=>{
                const data = Array.isArray(response) ? response : response?.data || [];
                setSubtopics(data);
            }).catch(()=>setSubtopics([])).finally(()=>setLoadingSubtopics(false));
        } else {
            setSubtopics([]);
        }
    }, [
        metadata.topicId
    ]);
    // Comprehensive metadata name fetching function
    const fetchMetadataNames = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (metadataToUse)=>{
        if (!metadataToUse) return;
        const promises = [];
        // Fetch chapter name (system) – also set systemEditName so text box shows selected system like subject
        if (metadataToUse.systemId) {
            promises.push(systemsService.getSystem(metadataToUse.systemId).then((chapter)=>{
                const name = chapter?.name || "";
                setSystemName(name);
                setSystemEditName(name);
            }).catch(()=>{
                setSystemName("");
                setSystemEditName("");
            }));
        } else {
            setSystemName("");
            setSystemEditName("");
        }
        // Fetch topic name – also set topicEditName so text box shows selected topic like subject
        if (metadataToUse.topicId) {
            promises.push(topicsService.getTopic(metadataToUse.topicId).then((topic)=>{
                const name = topic?.name || "";
                setTopicName(name);
                setTopicEditName(name);
            }).catch(()=>{
                setTopicName("");
                setTopicEditName("");
            }));
        }
        // Fetch category name
        const selectedId = metadataToUse.categoryId;
        if (selectedId) {
            promises.push(categoriesService.getCategory(selectedId).then((tag)=>{
                if (tag) {
                    const name = tag.name || "";
                    setCategoryName(name);
                    setSubjectEditName(name);
                    setCategories((prev)=>{
                        const existing = prev.find((t)=>t.id === tag.id);
                        if (existing) return prev;
                        return [
                            ...prev,
                            tag
                        ];
                    });
                }
            }).catch(()=>{
                setCategoryName("");
                setSubjectEditName("");
            }));
        } else {
            setCategoryName("");
            setSubjectEditName("");
        }
        await Promise.all(promises);
        setMetadataNamesFetched(true);
    }, []);
    // Fetch metadata names on mount if initialData exists
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (initialData?.metadata && !metadataNamesFetched) {
            fetchMetadataNames(initialData.metadata);
        }
    }, [
        initialData?.metadata,
        metadataNamesFetched,
        fetchMetadataNames
    ]);
    // Fetch metadata names when metadata state changes or when entering preview mode
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const hasMetadata = metadata.systemId || metadata.topicId || metadata.productTagId || metadata.productTagIds || metadata.subject || metadata.system || metadata.productId;
        if (hasMetadata) {
            // Always fetch when entering preview mode, or if not fetched yet
            if (isPreviewMode || !metadataNamesFetched) {
                fetchMetadataNames(metadata);
            }
        }
    }, [
        metadata.systemId,
        metadata.topicId,
        metadata.productTagId,
        metadata.productTagIds,
        metadata.subject,
        metadata.system,
        metadata.productId,
        metadataNamesFetched,
        isPreviewMode,
        fetchMetadataNames,
        metadata
    ]);
    // Handle metadata changes – set text box values immediately when selecting from dropdown (same as subject)
    const handleSystemChange = (systemId)=>{
        const selectedSystem = chapters.find((c)=>c.id === systemId);
        const derivedProductId = selectedSystem?.productId || selectedSystem?.product?.id;
        setSystemEditName(selectedSystem?.name || "");
        setMetadata((prev)=>({
                ...prev,
                systemId: systemId || undefined,
                productId: derivedProductId || prev.productId,
                topicId: undefined
            }));
    };
    const handleTopicChange = (topicId)=>{
        const selectedTopic = topics.find((t)=>t.id === topicId);
        setTopicEditName(selectedTopic?.name || "");
        setMetadata((prev)=>({
                ...prev,
                topicId: topicId || undefined,
                subtopicId: undefined
            }));
    };
    const handleSubtopicChange = (subtopicId)=>{
        const selectedSubtopic = subtopics.find((s)=>s.id === subtopicId);
        setSubtopicEditName(selectedSubtopic?.name || "");
        setMetadata((prev)=>({
                ...prev,
                subtopicId: subtopicId || undefined
            }));
    };
    const handleTagSelect = (productTagId)=>{
        setMetadata((prev)=>({
                ...prev,
                // Single-select only
                productTagId: productTagId || undefined,
                productTagIds: productTagId ? [
                    productTagId
                ] : undefined
            }));
    };
    const getSelectedTagName = ()=>{
        // First check if we have it in state
        if (categoryName) return categoryName;
        // Then check categories array
        const selectedId = metadata.categoryId || metadata.productTagId || metadata.productTagIds && metadata.productTagIds[0];
        if (!selectedId) return "";
        const selected = categories.find((t)=>t.id === selectedId);
        return selected?.name || "";
    };
    // Add new Subject/System/Topic to DB (same pattern as bulk DOCX uploader)
    const handleAddMetaSubmit = async ()=>{
        if (!addMetaContext) return;
        const name = addMetaName.trim();
        if (!name) {
            setAddMetaError("Name is required");
            return;
        }
        setAddMetaError(null);
        const nameLower = name.toLowerCase();
        // Pre-check: if same name already exists in DB, show "already exists" modal and select it (don't call create)
        if (addMetaContext.type === "subject") {
            const existingCategory = categories.find((t)=>String(t?.name ?? "").trim().toLowerCase() === nameLower);
            if (existingCategory) {
                setMetadata((prev)=>({
                        ...prev,
                        categoryId: existingCategory.id,
                        productTagIds: [
                            existingCategory.id
                        ],
                        subject: existingCategory.name
                    }));
                setSubjectEditName(existingCategory.name);
                setAddMetaContext(null);
                setAlreadyExistsMessage("This Category already exists. We've selected it for you.");
                return;
            }
        } else if (addMetaContext.type === "product") {
            const existingProduct = products.find((p)=>String(p?.name ?? "").trim().toLowerCase() === nameLower);
            if (existingProduct) {
                setMetadata((prev)=>({
                        ...prev,
                        productId: existingProduct.id
                    }));
                setProductEditName(existingProduct.name);
                setAddMetaContext(null);
                setAlreadyExistsMessage("This Product already exists. We've selected it for you.");
                return;
            }
        } else if (addMetaContext.type === "chapter") {
            // Find a default product (e.g. USMLE Step 1) or use the first one
            const defaultProduct = products.find((p)=>typeof p.name === "string" && p.name.toLowerCase().includes("step 1")) || products[0];
            const productId = defaultProduct?.id;
            if (productId) {
                const existingSystem = chapters.find((c)=>(c.productId === productId || c.product?.id === productId) && String(c?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingSystem) {
                    setMetadata((prev)=>({
                            ...prev,
                            systemId: existingSystem.id,
                            productId: existingSystem.productId || existingSystem.product?.id || productId,
                            system: existingSystem.name,
                            topicId: undefined
                        }));
                    setSystemEditName(existingSystem.name);
                    setAddMetaContext(null);
                    setAlreadyExistsMessage("This System already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (addMetaContext.type === "topic") {
            const systemId = metadata.systemId;
            if (systemId) {
                let topicList = topics;
                if (topicList.length === 0) {
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    topicList = Array.isArray(list) ? list : list?.data ?? [];
                    setTopics(topicList);
                }
                const existingTopic = topicList.find((t)=>String(t?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingTopic) {
                    setMetadata((prev)=>({
                            ...prev,
                            topicId: existingTopic.id
                        }));
                    setTopicEditName(existingTopic.name);
                    setAddMetaContext(null);
                    setAlreadyExistsMessage("This Topic already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (addMetaContext.type === "subtopic") {
            const topicId = metadata.topicId;
            if (topicId) {
                let subtopicList = subtopics;
                if (subtopicList.length === 0) {
                    const list = await subtopicsService.getSubtopics({
                        topicId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    subtopicList = Array.isArray(list) ? list : list?.data ?? [];
                    setSubtopics(subtopicList);
                }
                const existingSubtopic = subtopicList.find((s)=>String(s?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingSubtopic) {
                    setMetadata((prev)=>({
                            ...prev,
                            subtopicId: existingSubtopic.id
                        }));
                    setSubtopicEditName(existingSubtopic.name);
                    setAddMetaContext(null);
                    setAlreadyExistsMessage("This Subtopic already exists. We've selected it for you.");
                    return;
                }
            }
        }
        setAddMetaLoading(true);
        try {
            if (addMetaContext.type === "subject") {
                const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
                const res = await categoriesService.createCategory({
                    name,
                    slug,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setCategories(data);
                    setMetadata((prev)=>({
                            ...prev,
                            categoryId: id,
                            productTagIds: [
                                id
                            ],
                            subject: name
                        }));
                    setAddMetaContext(null);
                }
            } else if (addMetaContext.type === "product") {
                const categoryId = metadata.categoryId;
                const res = await productsService.createProduct({
                    name,
                    categoryId,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setProducts(data);
                    setMetadata((prev)=>({
                            ...prev,
                            productId: id
                        }));
                    setAddMetaContext(null);
                }
            } else if (addMetaContext.type === "chapter") {
                // Find a default product (e.g. USMLE Step 1) or use the first one
                const fallbackProduct = products.find((p)=>typeof p.name === "string" && p.name.toLowerCase().includes("step 1")) || products[0];
                const productId = fallbackProduct?.id;
                if (!productId) {
                    setAddMetaError("No default product available to attach this system.");
                    setAddMetaLoading(false);
                    return;
                }
                const res = await systemsService.createSystem({
                    productId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setSystems(data);
                    setMetadata((prev)=>({
                            ...prev,
                            systemId: id,
                            productId,
                            system: name,
                            topicId: undefined
                        }));
                    setAddMetaContext(null);
                }
            } else if (addMetaContext.type === "topic") {
                const systemId = metadata.systemId;
                if (!systemId) {
                    setAddMetaError("Select a system first");
                    setAddMetaLoading(false);
                    return;
                }
                const res = await topicsService.createTopic({
                    systemId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setTopics(data);
                    setMetadata((prev)=>({
                            ...prev,
                            topicId: id
                        }));
                    setAddMetaContext(null);
                }
            } else if (addMetaContext.type === "subtopic") {
                const topicId = metadata.topicId;
                if (!topicId) {
                    setAddMetaError("Select a topic first");
                    setAddMetaLoading(false);
                    return;
                }
                const res = await subtopicsService.createSubtopic({
                    topicId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const listRes = await subtopicsService.getSubtopics({
                        topicId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    let data = Array.isArray(listRes) ? listRes : listRes?.data || [];
                    if (!data.some((s)=>s.id === id)) {
                        data = [
                            ...data,
                            {
                                id,
                                name,
                                topicId
                            }
                        ];
                    }
                    setSubtopics(data);
                    setMetadata((prev)=>({
                            ...prev,
                            subtopicId: id
                        }));
                    setSubtopicEditName(name);
                    setAddMetaContext(null);
                } else {
                    setAddMetaError("Subtopic was created but no ID was returned. Please refresh and try again.");
                }
            }
        } catch (e) {
            const rawMessage = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ApiHttpError"].is(e) ? e.message : e instanceof Error ? e.message : "";
            const status = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ApiHttpError"].is(e) ? e.status : undefined;
            const lower = String(rawMessage).toLowerCase();
            const isDuplicate = lower.includes("already exists") || lower.includes("unique constraint") || lower.includes("duplicate") || lower.includes("p2002") || status === 409 || status === 500 && (lower.includes("unique") || lower.includes("duplicate"));
            const label = addMetaContext?.type === "subject" ? "Category" : addMetaContext?.type === "product" ? "Product" : addMetaContext?.type === "chapter" ? "System" : addMetaContext?.type === "subtopic" ? "Subtopic" : "Topic";
            if (isDuplicate) {
                const nameVal = addMetaName.trim();
                if (addMetaContext.type === "subject") {
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setCategories(data);
                    const existing = data.find((t)=>String(t?.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        setMetadata((prev)=>({
                                ...prev,
                                categoryId: existing.id,
                                productTagIds: [
                                    existing.id
                                ],
                                subject: existing.name
                            }));
                        setSubjectEditName(existing.name);
                        setAddMetaContext(null);
                        setAddMetaError(null);
                        setAlreadyExistsMessage("This Category already exists. We've selected it for you.");
                    } else {
                        setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (addMetaContext.type === "product") {
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setProducts(data);
                    const existing = data.find((p)=>String(p?.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        setMetadata((prev)=>({
                                ...prev,
                                productId: existing.id
                            }));
                        setProductEditName(existing.name);
                        setAddMetaContext(null);
                        setAddMetaError(null);
                        setAlreadyExistsMessage("This Product already exists. We've selected it for you.");
                    } else {
                        setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (addMetaContext.type === "chapter") {
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setSystems(data);
                    const existing = data.find((c)=>String(c?.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        const productId = existing.productId || existing.product?.id;
                        setMetadata((prev)=>({
                                ...prev,
                                systemId: existing.id,
                                productId: productId || prev.productId,
                                system: existing.name,
                                topicId: undefined
                            }));
                        setSystemEditName(existing.name);
                        setAddMetaContext(null);
                        setAddMetaError(null);
                        setAlreadyExistsMessage("This System already exists. We've selected it for you.");
                        const topicRes = await topicsService.getTopics({
                            systemId: existing.id,
                            status: "ACTIVE"
                        });
                        const topicData = Array.isArray(topicRes) ? topicRes : topicRes?.data || [];
                        setTopics(topicData);
                    } else {
                        setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (addMetaContext.type === "topic") {
                    const systemId = metadata.systemId;
                    if (systemId) {
                        const list = await topicsService.getTopics({
                            systemId,
                            status: "ACTIVE",
                            listAll: true
                        });
                        const data = Array.isArray(list) ? list : list?.data || [];
                        setTopics(data);
                        const existing = data.find((t)=>String(t?.name).trim().toLowerCase() === nameVal.toLowerCase());
                        if (existing) {
                            setMetadata((prev)=>({
                                    ...prev,
                                    topicId: existing.id
                                }));
                            setTopicEditName(existing.name);
                            setAddMetaContext(null);
                            setAddMetaError(null);
                            setAlreadyExistsMessage("This Topic already exists. We've selected it for you.");
                        } else {
                            setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                        }
                    } else {
                        setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (addMetaContext.type === "subtopic") {
                    const topicId = metadata.topicId;
                    if (topicId) {
                        const list = await subtopicsService.getSubtopics({
                            topicId,
                            status: "ACTIVE",
                            listAll: true
                        });
                        const data = Array.isArray(list) ? list : list?.data || [];
                        setSubtopics(data);
                        const existing = data.find((s)=>String(s?.name).trim().toLowerCase() === nameVal.toLowerCase());
                        if (existing) {
                            setMetadata((prev)=>({
                                    ...prev,
                                    subtopicId: existing.id
                                }));
                            setSubtopicEditName(existing.name);
                            setAddMetaContext(null);
                            setAddMetaError(null);
                            setAlreadyExistsMessage("This Subtopic already exists. We've selected it for you.");
                        } else {
                            setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                        }
                    } else {
                        setAddMetaError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                }
            } else {
                setAddMetaError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to create"));
            }
        } finally{
            setAddMetaLoading(false);
        }
    };
    // Update existing Subject/System/Topic names in DB
    const handleUpdateSubjectName = async ()=>{
        const selectedId = metadata.categoryId || metadata.productTagId || metadata.productTagIds && metadata.productTagIds[0];
        const name = subjectEditName.trim();
        if (!selectedId || !name) return;
        try {
            await categoriesService.updateCategory(selectedId, {
                name
            });
            const list = await categoriesService.getCategories({
                status: "ACTIVE"
            });
            const data = Array.isArray(list) ? list : list?.data || [];
            setCategories(data);
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to update category"),
                variant: "destructive"
            });
        }
    };
    const handleUpdateSystemName = async ()=>{
        const systemId = metadata.systemId;
        const name = systemEditName.trim();
        if (!systemId || !name) return;
        try {
            await systemsService.updateSystem(systemId, {
                name
            });
            const list = await systemsService.getSystems({
                status: "ACTIVE",
                listAll: true
            });
            const data = Array.isArray(list) ? list : list?.data || [];
            setSystems(data);
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to update system"),
                variant: "destructive"
            });
        }
    };
    const handleUpdateTopicName = async ()=>{
        const topicId = metadata.topicId;
        const name = topicEditName.trim();
        if (!topicId || !name) return;
        try {
            const systemId = metadata.systemId;
            await topicsService.updateTopic(topicId, {
                name,
                systemId: systemId
            });
            if (systemId) {
                const list = await topicsService.getTopics({
                    systemId,
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setTopics(data);
            }
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to update topic"),
                variant: "destructive"
            });
        }
    };
    const handleUpdateProductName = async ()=>{
        const productId = metadata.productId;
        const name = productEditName.trim();
        if (!productId || !name) return;
        try {
            await productsService.updateProduct(productId, {
                name,
                categoryId: metadata.categoryId || undefined
            });
            const list = await productsService.getProducts({
                status: "ACTIVE"
            });
            const data = Array.isArray(list) ? list : list?.data || [];
            setProducts(data);
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to update product"),
                variant: "destructive"
            });
        }
    };
    const handleUpdateSubtopicName = async ()=>{
        const subtopicId = metadata.subtopicId;
        const topicId = metadata.topicId;
        const name = subtopicEditName.trim();
        if (!subtopicId || !name) return;
        try {
            await subtopicsService.updateSubtopic(subtopicId, {
                name,
                topicId: topicId || undefined
            });
            if (topicId) {
                const list = await subtopicsService.getSubtopics({
                    topicId,
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setSubtopics(data);
            }
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to update subtopic"),
                variant: "destructive"
            });
        }
    };
    // Generate question ID based on chapter and topic (system removed from UI)
    const generateQuestionId = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        if (!metadata.systemId || !metadata.topicId) {
            return "Q-XXXX-XXXX-XXXX";
        }
        const subjectAbbr = systemName ? systemName.split(" ").map((word)=>word.charAt(0).toUpperCase()).join("").substring(0, 4) : "SUB";
        const topicIdPart = metadata.topicId.slice(-4).toUpperCase();
        return `Q-${subjectAbbr}-${topicIdPart}`;
    }, [
        metadata.systemId,
        metadata.topicId,
        systemName
    ]);
    // Track if questionId was manually edited (including if it was loaded from saved data)
    const [isQuestionIdManuallyEdited, setIsQuestionIdManuallyEdited] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Initialize question ID from initial data or generate it
    // This should only run when initialData changes (e.g., when loading a question for editing)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (initialData?.metadata?.questionId) {
            // If there's a stored questionId, use it and mark as manually edited
            // This preserves manually edited questionIds when returning to edit mode
            setQuestionId(initialData.metadata.questionId);
            setIsQuestionIdManuallyEdited(true);
        } else {
            // Only generate if there's no stored questionId
            // This handles the case when creating a new question
            const generatedId = generateQuestionId();
            if ("TURBOPACK compile-time truthy", 1) {
                console.log("[QuestionEditor] Generating new questionId:", generatedId);
            }
            setQuestionId(generatedId);
            setIsQuestionIdManuallyEdited(false);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        initialData?.metadata?.questionId
    ]); // Only depend on initialData.questionId, not generateQuestionId
    // Update question ID when metadata changes (only if user hasn't manually edited it)
    // This should NOT run if we have a stored questionId from initialData
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Only auto-generate if:
        // 1. User hasn't manually edited it, AND
        // 2. There's no stored questionId from initialData (to preserve saved questionIds)
        if (!isQuestionIdManuallyEdited && !initialData?.metadata?.questionId) {
            setQuestionId(generateQuestionId());
        }
    }, [
        generateQuestionId,
        isQuestionIdManuallyEdited,
        initialData?.metadata?.questionId
    ]);
    // Convert markdown blocks to HTML when stemBlocks are first loaded
    // This ensures that markdown content (from bulk upload) is properly rendered in edit mode
    const [hasConvertedStemBlocks, setHasConvertedStemBlocks] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const convertStemBlocks = async ()=>{
            if (stemBlocks.length === 0 || hasConvertedStemBlocks) return;
            // Check if any blocks have markdown that needs conversion
            const needsConversion = stemBlocks.some((block)=>{
                if (block.type === "text") {
                    const html = block.data?.html || "";
                    const markdown = block.data?.markdown || "";
                    const isEmptyHtml = !html || html.trim() === "" || html.trim() === "<p></p>" || html.trim() === "<p><br></p>" || html.trim() === "<p> </p>" || html.trim() === "<p><br/></p>" || html.trim() === "<div></div>" || html.trim() === "<div><br></div>";
                    // Check if HTML contains raw markdown syntax
                    const htmlInnerText = html.replace(/<[^>]+>/g, '').trim();
                    const markdownPatterns = [
                        /\*\*[^*]+\*\*/,
                        /\*[^*\n]+\*/,
                        /^[-*+]\s/m,
                        /^\d+\.\s/m,
                        /^#{1,6}\s/m
                    ];
                    const containsMarkdownSyntax = !isEmptyHtml && markdownPatterns.some((pattern)=>pattern.test(htmlInnerText) || pattern.test(html));
                    return (isEmptyHtml || containsMarkdownSyntax) && markdown && markdown.trim();
                }
                return false;
            });
            if (!needsConversion) {
                setHasConvertedStemBlocks(true);
                return;
            }
            // Convert markdown to HTML for all blocks that need it
            const updatedBlocks = await Promise.all(stemBlocks.map(async (block)=>{
                if (block.type === "text") {
                    const html = block.data?.html || "";
                    const markdown = block.data?.markdown || "";
                    const isEmptyHtml = !html || html.trim() === "" || html.trim() === "<p></p>" || html.trim() === "<p><br></p>" || html.trim() === "<p> </p>" || html.trim() === "<p><br/></p>" || html.trim() === "<div></div>" || html.trim() === "<div><br></div>";
                    const htmlInnerText = html.replace(/<[^>]+>/g, '').trim();
                    const markdownPatterns = [
                        /\*\*[^*]+\*\*/,
                        /\*[^*\n]+\*/,
                        /^[-*+]\s/m,
                        /^\d+\.\s/m,
                        /^#{1,6}\s/m
                    ];
                    const containsMarkdownSyntax = !isEmptyHtml && markdownPatterns.some((pattern)=>pattern.test(htmlInnerText) || pattern.test(html));
                    if ((isEmptyHtml || containsMarkdownSyntax) && markdown && markdown.trim()) {
                        // Convert markdown to HTML using async conversion for proper rendering
                        const convertedHtml = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTMLAsync"])([
                            block
                        ]);
                        return {
                            ...block,
                            data: {
                                ...block.data,
                                html: convertedHtml !== "<p></p>" ? convertedHtml : html
                            }
                        };
                    }
                }
                return block;
            }));
            // Only update if blocks actually changed
            const hasChanges = updatedBlocks.some((block, index)=>{
                const original = stemBlocks[index];
                return block.type === "text" && original.type === "text" && block.data?.html !== original.data?.html;
            });
            if (hasChanges) {
                setStemBlocks(updatedBlocks);
            }
            setHasConvertedStemBlocks(true);
        };
        convertStemBlocks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        initialData?.stem
    ]); // Only run when initialData.stem changes (when question is loaded)
    // Get the active editor based on activeSection
    // This function should NOT call setState to avoid infinite loops
    const getActiveEditor = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        // Collect all editors including per-answer explanations
        const allEditors = [
            {
                editor: stemEditorRef.current,
                section: "stem"
            },
            {
                editor: explanationEditorRef.current,
                section: "explanation"
            },
            // Include all per-answer explanation editors
            ...Object.entries(perAnswerEditorRefs.current).filter(([_, editor])=>editor !== null).map(([label, editor])=>({
                    editor: editor,
                    section: `per-answer-${label}`,
                    label
                })),
            // Include all text block editors (including table block editors)
            ...Object.entries(textBlockEditorRefs.current).filter(([_, editor])=>editor !== null).map(([blockId, editor])=>({
                    editor: editor,
                    section: `explanation-block-${blockId}`
                }))
        ];
        // First, check which editor has focus (without updating state)
        // This is the most reliable way to detect the active editor
        for (const item of allEditors){
            if (item.editor && item.editor.isFocused) {
                return item.editor;
            }
        }
        // Fallback to activeSection-based detection
        if (activeSection === "stem" && stemEditorRef.current) {
            return stemEditorRef.current;
        } else if (activeSection === "explanation") {
            // If there's a main explanation editor, use it
            if (explanationEditorRef.current) {
                return explanationEditorRef.current;
            }
            // Otherwise, return the first text block editor if available
            const firstTextBlockEditor = Object.values(textBlockEditorRefs.current).find((editor)=>editor !== null);
            if (firstTextBlockEditor) {
                return firstTextBlockEditor;
            }
        } else if (activeSection?.startsWith("per-answer-")) {
            // Try activePerAnswerLabel first
            if (activePerAnswerLabel && perAnswerEditorRefs.current[activePerAnswerLabel]) {
                return perAnswerEditorRefs.current[activePerAnswerLabel];
            }
            // Extract label from section string if activePerAnswerLabel is not set
            const label = activeSection.replace("per-answer-", "");
            if (label && perAnswerEditorRefs.current[label]) {
                return perAnswerEditorRefs.current[label];
            }
        } else if (activeSection?.startsWith("explanation-block-")) {
            const blockId = activeSection.replace("explanation-block-", "");
            const textBlockEditor = textBlockEditorRefs.current[blockId];
            if (textBlockEditor) {
                return textBlockEditor;
            }
        }
        // Return the first available editor as last resort
        return allEditors[0]?.editor || stemEditorRef.current || explanationEditorRef.current || null;
    }, [
        activeSection,
        activePerAnswerLabel
    ]);
    // Handler to set active section when editor is focused
    // Use a ref to prevent infinite loops
    const lastFocusedSectionRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const handleEditorFocus = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((section, label)=>{
        // Only update if section actually changed
        if (lastFocusedSectionRef.current !== section) {
            lastFocusedSectionRef.current = section;
            setActiveSection(section);
            if (label !== undefined) {
                setActivePerAnswerLabel(label);
            }
        }
    }, []);
    const handleInsertImage = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (file)=>{
        try {
            const result = await questionsService.uploadImage(file);
            const imageUrl = result.url;
            const activeEditor = getActiveEditor();
            if (activeEditor) {
                activeEditor.chain().focus().setImage({
                    src: imageUrl
                }).run();
            }
        } catch (error) {
            console.error("Failed to upload image:", error);
            toast({
                title: "Upload Failed",
                description: "Failed to upload image. Please try again.",
                variant: "destructive"
            });
        }
    }, [
        getActiveEditor,
        questionsService
    ]);
    const handleInsertLink = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((url, text)=>{
        const activeEditor = getActiveEditor();
        if (activeEditor) {
            if (text) {
                activeEditor.chain().focus().insertContent(`<a href="${url}">${text}</a>`).run();
            } else {
                activeEditor.chain().focus().setLink({
                    href: url
                }).run();
            }
        }
    }, [
        getActiveEditor
    ]);
    const handleInsertTable = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        const activeEditor = getActiveEditor();
        if (activeEditor) {
            // Insert table with proper structure
            activeEditor.chain().focus().insertTable({
                rows: 3,
                cols: 3,
                withHeaderRow: true
            }).run();
        }
    }, [
        getActiveEditor
    ]);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const isSaveBusy = saving || isSavingExternal;
    const handleSave = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (saving || isSavingExternal) return;
        setSaving(true);
        try {
            let metadataToSave = {
                ...metadata,
                questionId
            };
            const resolved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["resolveCreatorMetadataIds"])(metadataToSave);
            metadataToSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mergeResolvedMetadata"])(metadataToSave, resolved);
            setMetadata((prev)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mergeResolvedMetadata"])(prev, resolved));
            if (!metadataToSave.topicId) {
                const topicLabel = metadataToSave.parsedTopicName || parsedTopicName;
                toast({
                    title: "Registration Error",
                    description: topicLabel ? `Could not match topic "${topicLabel}" in the database. Select an existing topic from the dropdown or use + to add it.` : "Please select a topic for this question.",
                    variant: "destructive"
                });
                return;
            }
            await onSave({
                stem: stemBlocks,
                choices,
                perAnswerExplanations,
                mainExplanation: mainExplanationBlocks,
                metadata: metadataToSave
            });
        } finally{
            setSaving(false);
        }
    }, [
        stemBlocks,
        choices,
        perAnswerExplanations,
        mainExplanationBlocks,
        metadata,
        questionId,
        onSave,
        parsedTopicName,
        toast,
        isSavingExternal
    ]);
    const handleChoiceChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index, field, value)=>{
        const newChoices = [
            ...choices
        ];
        newChoices[index] = {
            ...newChoices[index],
            [field]: value
        };
        setChoices(newChoices);
    }, [
        choices
    ]);
    const handleAddChoice = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        const labels = [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F",
            "G",
            "H"
        ];
        const nextLabel = labels[choices.length] || String.fromCharCode(65 + choices.length);
        setChoices([
            ...choices,
            {
                label: nextLabel,
                text: "",
                correct: false,
                value: nextLabel
            }
        ]);
    }, [
        choices
    ]);
    const handleRemoveChoice = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((index)=>{
        const choice = choices[index];
        if (choice) {
            // Remove per-answer explanation when choice is removed
            const newPerAnswerExplanations = {
                ...perAnswerExplanations
            };
            delete newPerAnswerExplanations[choice.label];
            setPerAnswerExplanations(newPerAnswerExplanations);
            delete perAnswerEditorRefs.current[choice.label];
        }
        setChoices(choices.filter((_, i)=>i !== index));
    }, [
        choices,
        perAnswerExplanations
    ]);
    const handlePerAnswerExplanationChange = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((choiceLabel, html)=>{
        // Preserve existing block IDs when converting HTML back to blocks
        const existingBlocks = perAnswerExplanations[choiceLabel] || [];
        const newBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["htmlToBlocks"])(html, existingBlocks);
        setPerAnswerExplanations((prev)=>({
                ...prev,
                [choiceLabel]: newBlocks
            }));
    }, [
        perAnswerExplanations
    ]);
    const handleAddTextBlock = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        const newBlock = {
            id: `text-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: "text",
            order: mainExplanationBlocks.length,
            data: {
                html: "<p></p>",
                markdown: ""
            }
        };
        setMainExplanationBlocks([
            ...mainExplanationBlocks,
            newBlock
        ]);
        // Focus the new block
        setTimeout(()=>{
            setActiveSection(`explanation-block-${newBlock.id}`);
        }, 100);
    }, [
        mainExplanationBlocks
    ]);
    const handleAddPerAnswerExplanations = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        // Check if a per-answer explanations block already exists
        const existingPerAnswerBlock = mainExplanationBlocks.find((block)=>block.type === "per-answer-explanation" && block.data?.allChoices === true);
        if (existingPerAnswerBlock) {
            return;
        }
        // Add a single block that contains all per-answer explanations
        const newBlock = {
            id: `per-answer-all-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: "per-answer-explanation",
            order: mainExplanationBlocks.length,
            data: {
                placeholder: true,
                isPerAnswerExplanation: true,
                allChoices: true
            }
        };
        setMainExplanationBlocks([
            ...mainExplanationBlocks,
            newBlock
        ]);
    }, [
        mainExplanationBlocks,
        choices
    ]);
    const canAddPerAnswerExplanations = choices.length > 0 && !mainExplanationBlocks.some((block)=>block.type === "per-answer-explanation" && block.data?.allChoices === true);
    // Always get the active editor - will return first available if none focused
    const activeEditor = getActiveEditor();
    // If in preview mode, show unified preview component
    if (isPreviewMode) {
        const questionData = {
            stem: stemBlocks,
            choices: choices,
            mainExplanation: mainExplanationBlocks,
            perAnswerExplanations: perAnswerExplanations,
            metadata: {
                ...metadata,
                questionId: questionId || metadata?.questionId
            }
        };
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
            questionData: questionData,
            questionId: questionId || metadata?.questionId || undefined,
            onEdit: ()=>{
                setIsPreviewMode(false);
                onPreviewModeChange?.(false);
            },
            onClose: ()=>{
                setIsPreviewMode(false);
                onPreviewModeChange?.(false);
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
            lineNumber: 1456,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$UnifiedToolbar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                editor: activeEditor,
                activeSection: activeSection,
                onInsertImage: ()=>{
                    if (activeSection === "stem" || activeSection === "explanation" || activeSection?.startsWith("explanation-block-")) {
                        setImageModalContext(activeSection === "stem" ? "stem" : "explanation");
                        setShowImageModal(true);
                    } else if (activeSection?.startsWith("per-answer-") && activePerAnswerLabel) {
                        setImageModalContext("choice");
                        setShowImageModal(true);
                    }
                },
                onInsertLink: ()=>{
                    if (activeSection === "stem" || activeSection === "explanation" || activeSection?.startsWith("explanation-block-")) {
                        setImageModalContext(activeSection === "stem" ? "stem" : "explanation");
                        setShowLinkModal(true);
                    } else if (activeSection?.startsWith("per-answer-") && activePerAnswerLabel) {
                        setImageModalContext("choice");
                        setShowLinkModal(true);
                    }
                },
                onInsertTable: handleInsertTable,
                onAddTextBlock: handleAddTextBlock,
                onAddPerAnswerExplanations: handleAddPerAnswerExplanations,
                canAddPerAnswerExplanations: canAddPerAnswerExplanations
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 1474,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-shrink-0 border-b p-4 bg-background dark:bg-gray-900 border-border dark:border-gray-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                        className: "text-sm font-semibold text-muted-foreground dark:text-gray-300",
                                        children: "Question ID:"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 1506,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                type: "text",
                                                value: questionId,
                                                onChange: (e)=>{
                                                    setQuestionId(e.target.value);
                                                    setIsQuestionIdManuallyEdited(true);
                                                },
                                                className: "text-sm font-mono font-bold w-48 bg-card dark:bg-gray-800 border-border dark:border-gray-700 text-foreground dark:text-gray-100",
                                                placeholder: "Q-XXXX-XXXX-XXXX"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1508,
                                                columnNumber: 17
                                            }, this),
                                            isQuestionIdManuallyEdited && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "ghost",
                                                size: "sm",
                                                onClick: ()=>{
                                                    setIsQuestionIdManuallyEdited(false);
                                                    setQuestionId(generateQuestionId());
                                                },
                                                className: "h-8 w-8 p-0",
                                                title: "Reset to auto-generated",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                    lineNumber: 1530,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1519,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 1507,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 1505,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 1504,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: onCancel,
                                    disabled: isSaveBusy,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 1537,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    disabled: isSaveBusy,
                                    onClick: ()=>{
                                        setIsPreviewMode(true);
                                        onPreviewModeChange?.(true);
                                    },
                                    children: "Preview"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 1540,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>void handleSave(),
                                    disabled: isSaveBusy,
                                    className: "min-w-[7.5rem] bg-primary dark:bg-blue-600 text-primary-foreground dark:text-white hover:bg-primary/90 dark:hover:bg-blue-700 disabled:opacity-70",
                                    children: isSaveBusy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "mr-2 h-4 w-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1557,
                                                columnNumber: 19
                                            }, this),
                                            saveBusyLabel ?? (isSavingExternal ? "Please wait…" : "Saving…")
                                        ]
                                    }, void 0, true) : "Save"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 1550,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 1536,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                    lineNumber: 1503,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 1502,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "h-full grid grid-cols-1 lg:grid-cols-5 gap-3 p-3 lg:p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2 flex flex-col overflow-hidden min-h-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "p-6 shadow-md border border-border/40 dark:border-gray-700 bg-card/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl h-full flex flex-col overflow-hidden",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex-shrink-0 mb-4 cursor-pointer",
                                            onClick: (e)=>{
                                                const target = e.target;
                                                if (target.closest("[contenteditable]")) return;
                                                setActiveSection("stem");
                                                stemEditorRef.current?.chain().focus().run();
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                className: "text-xs font-bold text-primary/70 dark:text-blue-400 uppercase tracking-widest",
                                                children: "Clinical Case"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1584,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                            lineNumber: 1575,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-h-0 overflow-y-auto pr-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: `flex-shrink-0 mb-1 rounded-lg ${activeSection === "stem" ? "ring-2 ring-primary" : ""}`,
                                                    onClickCapture: ()=>setActiveSection("stem"),
                                                    onClick: (e)=>{
                                                        const target = e.target;
                                                        setActiveSection("stem");
                                                        if (!target.closest("[contenteditable]")) {
                                                            stemEditorRef.current?.chain().focus().run();
                                                        }
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$RichTextEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        content: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTML"])(stemBlocks),
                                                        onChange: async (html)=>{
                                                            // Preserve existing block IDs when converting HTML back to blocks
                                                            const newBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["htmlToBlocks"])(html, stemBlocks);
                                                            setStemBlocks(newBlocks);
                                                        },
                                                        editorRef: (editor)=>{
                                                            stemEditorRef.current = editor;
                                                            if (editor) {
                                                                editor.on("focus", ()=>handleEditorFocus("stem"));
                                                            }
                                                        },
                                                        placeholder: "Enter the question stem...",
                                                        className: ""
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                        lineNumber: 1603,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                    lineNumber: 1592,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex-shrink-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between mb-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                                                    className: "text-sm font-semibold text-foreground dark:text-gray-100",
                                                                    children: "Answer Options"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                    lineNumber: 1624,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            type: "button",
                                                                            variant: "outline",
                                                                            size: "sm",
                                                                            onClick: ()=>setShowPerAnswerExplanations(!showPerAnswerExplanations),
                                                                            title: showPerAnswerExplanations ? "Hide Per-Answer Explanations" : "Show Per-Answer Explanations",
                                                                            children: [
                                                                                showPerAnswerExplanations ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                                                    className: "h-4 w-4 mr-1"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1634,
                                                                                    columnNumber: 27
                                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                                    className: "h-4 w-4 mr-1"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1636,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                showPerAnswerExplanations ? "Hide" : "Show",
                                                                                " Explanations"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 1626,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            type: "button",
                                                                            variant: "outline",
                                                                            size: "sm",
                                                                            onClick: handleAddChoice,
                                                                            children: "Add Choice"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 1640,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                    lineNumber: 1625,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                            lineNumber: 1623,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2.5",
                                                            children: [
                                                                choices.map((choice, index)=>{
                                                                    const perAnswerBlocks = perAnswerExplanations[choice.label] || [];
                                                                    const isPerAnswerActive = activeSection === `per-answer-${choice.label}`;
                                                                    const isExpanded = expandedChoices[choice.label] ?? showPerAnswerExplanations;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                className: `flex items-center gap-3 p-3 rounded-lg border border-border/50 dark:border-gray-700 bg-background/50 dark:bg-gray-800/50 cursor-pointer ${isPerAnswerActive ? "ring-2 ring-primary" : ""}`,
                                                                                onClick: (e)=>{
                                                                                    const target = e.target;
                                                                                    setActiveSection(`per-answer-${choice.label}`);
                                                                                    setActivePerAnswerLabel(choice.label);
                                                                                    if (!target.closest("input") && !target.closest("button") && !target.closest("[contenteditable]") && isExpanded) {
                                                                                        const editor = perAnswerEditorRefs.current[choice.label];
                                                                                        if (editor) setTimeout(()=>editor.chain().focus().run(), 0);
                                                                                    }
                                                                                },
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                        className: "flex items-center gap-2 min-w-[80px]",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                                value: choice.label,
                                                                                                onChange: (e)=>handleChoiceChange(index, "label", e.target.value),
                                                                                                className: "w-10 text-center font-bold bg-card dark:bg-gray-800 text-foreground dark:text-gray-100 border-border dark:border-gray-700"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1671,
                                                                                                columnNumber: 31
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                                type: "checkbox",
                                                                                                checked: choice.correct,
                                                                                                onChange: (e)=>handleChoiceChange(index, "correct", e.target.checked),
                                                                                                className: "w-4 h-4",
                                                                                                title: "Correct answer"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1676,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1670,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                        className: "flex-1",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                            value: choice.text,
                                                                                            onChange: (e)=>handleChoiceChange(index, "text", e.target.value),
                                                                                            placeholder: "Enter choice text...",
                                                                                            className: "border-0 bg-transparent focus-visible:ring-1 text-foreground dark:text-gray-100 placeholder:text-muted-foreground dark:placeholder:text-gray-400"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1685,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1684,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "ghost",
                                                                                        size: "sm",
                                                                                        onClick: ()=>{
                                                                                            setExpandedChoices((prev)=>({
                                                                                                    ...prev,
                                                                                                    [choice.label]: !isExpanded
                                                                                                }));
                                                                                        },
                                                                                        className: "h-8 w-8 p-0",
                                                                                        title: isExpanded ? "Hide explanation" : "Show explanation",
                                                                                        children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1705,
                                                                                            columnNumber: 45
                                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1705,
                                                                                            columnNumber: 78
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1692,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "ghost",
                                                                                        size: "sm",
                                                                                        onClick: ()=>handleRemoveChoice(index),
                                                                                        className: "h-8 w-8 p-0",
                                                                                        children: "×"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1707,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                lineNumber: 1658,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                onClick: (e)=>{
                                                                                    e.stopPropagation();
                                                                                    setActiveSection(`per-answer-${choice.label}`);
                                                                                    setActivePerAnswerLabel(choice.label);
                                                                                    const target = e.target;
                                                                                    if (!target.closest("[contenteditable]")) {
                                                                                        const editor = perAnswerEditorRefs.current[choice.label];
                                                                                        if (editor) setTimeout(()=>editor.chain().focus().run(), 0);
                                                                                    }
                                                                                },
                                                                                className: "border border-border/30 dark:border-gray-700 rounded-lg bg-muted/20 dark:bg-gray-800/20",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                        className: "flex items-center justify-between",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                                                                            className: "text-xs font-semibold text-muted-foreground dark:text-gray-300",
                                                                                            children: [
                                                                                                "Explanation for ",
                                                                                                choice.label
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1734,
                                                                                            columnNumber: 33
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1733,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$PerAnswerExplanationEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                        blocks: perAnswerBlocks,
                                                                                        onChange: (html)=>{
                                                                                            handlePerAnswerExplanationChange(choice.label, html);
                                                                                        },
                                                                                        editorRef: (editor)=>{
                                                                                            perAnswerEditorRefs.current[choice.label] = editor;
                                                                                            if (editor) {
                                                                                                // Set up focus handler
                                                                                                editor.on("focus", ()=>{
                                                                                                    handleEditorFocus(`per-answer-${choice.label}`, choice.label);
                                                                                                });
                                                                                            }
                                                                                        },
                                                                                        placeholder: `Enter explanation for option ${choice.label}...`,
                                                                                        className: ""
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1738,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                lineNumber: 1720,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, index, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                        lineNumber: 1657,
                                                                        columnNumber: 25
                                                                    }, this);
                                                                }),
                                                                choices.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "text-center py-8 text-muted-foreground dark:text-gray-400 text-sm",
                                                                    children: 'No choices added. Click "Add Choice" to add options.'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                    lineNumber: 1761,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                            lineNumber: 1650,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                    lineNumber: 1622,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                            lineNumber: 1590,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 1573,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 1572,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-3 flex flex-col overflow-hidden min-h-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "overflow-y-auto flex-1 pr-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "p-6 shadow-md border border-border/40 dark:border-gray-700 bg-card/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl h-full flex flex-col",
                                        onClick: (e)=>{
                                            // Only run when clicking empty area (not inside a specific block or metadata), so block clicks keep focus on that block
                                            const target = e.target;
                                            if (target.closest('[data-explanation-block]')) return;
                                            if (target.closest('[data-metadata]')) return;
                                            if (target.closest("button") || target.closest("input") || target.closest("select") || target.closest('[data-slot="select-trigger"]') || target.closest("[contenteditable]")) return;
                                            setActiveSection("explanation");
                                            if (mainExplanationBlocks.length > 0) {
                                                const firstBlock = mainExplanationBlocks[0];
                                                const firstBlockEditor = textBlockEditorRefs.current[firstBlock.id];
                                                if (firstBlockEditor) {
                                                    setTimeout(()=>firstBlockEditor.chain().focus().run(), 50);
                                                }
                                            }
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex-shrink-0 mb-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                    className: "text-xs font-bold text-primary/70 dark:text-blue-400 uppercase tracking-widest",
                                                    children: "Explanation"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                    lineNumber: 1800,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1799,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex-1 min-h-0 overflow-y-auto explanation-container",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "space-y-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ExplanationBlockEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            blocks: mainExplanationBlocks,
                                                            onChange: setMainExplanationBlocks,
                                                            choices: choices,
                                                            perAnswerExplanations: perAnswerExplanations,
                                                            onPerAnswerExplanationChange: (choiceLabel, blocks)=>{
                                                                // Use the same handler as left panel to ensure synchronization
                                                                setPerAnswerExplanations((prev)=>({
                                                                        ...prev,
                                                                        [choiceLabel]: blocks
                                                                    }));
                                                            },
                                                            activeSection: activeSection,
                                                            activePerAnswerLabel: activePerAnswerLabel,
                                                            onSectionChange: (section, perAnswerLabel)=>{
                                                                setActiveSection(section);
                                                                setActivePerAnswerLabel(perAnswerLabel || null);
                                                            },
                                                            onInsertImage: (choiceLabel)=>{
                                                                setImageModalContext(choiceLabel ? "choice" : "explanation");
                                                                setActivePerAnswerLabel(choiceLabel || null);
                                                                setShowImageModal(true);
                                                            },
                                                            onInsertLink: (choiceLabel)=>{
                                                                setImageModalContext(choiceLabel ? "choice" : "explanation");
                                                                setActivePerAnswerLabel(choiceLabel || null);
                                                                setShowLinkModal(true);
                                                            },
                                                            onInsertTable: handleInsertTable,
                                                            editorRefs: {
                                                                main: explanationEditorRef,
                                                                perAnswer: perAnswerEditorRefs,
                                                                textBlocks: textBlockEditorRefs
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                            lineNumber: 1807,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "border-t border-border/40 dark:border-gray-700 pt-6 mt-6",
                                                            "data-metadata": true,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "Category"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1848,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-2 mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                            className: "min-w-0 flex-1",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                                                value: metadata.categoryId || metadata.productTagId || metadata.productTagIds && metadata.productTagIds[0] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                onValueChange: (v)=>handleTagSelect(v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v),
                                                                                                disabled: loadingCategories,
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                                        className: "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 [&>span]:line-clamp-1",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                                            placeholder: "Select Category...",
                                                                                                            children: resolveSelectLabel(metadata.categoryId || metadata.productTagId || metadata.productTagIds && metadata.productTagIds[0] || undefined, categories, parsedCategoryName, "Select Category...")
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                            lineNumber: 1866,
                                                                                                            columnNumber: 35
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 1865,
                                                                                                        columnNumber: 33
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                                        position: "popper",
                                                                                                        className: "w-[var(--radix-select-trigger-width)]",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                                className: "text-muted-foreground",
                                                                                                                children: "Select Category..."
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                lineNumber: 1879,
                                                                                                                columnNumber: 35
                                                                                                            }, this),
                                                                                                            categories.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                    value: tag.id,
                                                                                                                    children: tag.name
                                                                                                                }, tag.id, false, {
                                                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                    lineNumber: 1883,
                                                                                                                    columnNumber: 37
                                                                                                                }, this))
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 1878,
                                                                                                        columnNumber: 33
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1853,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1852,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                            type: "button",
                                                                                            variant: "outline",
                                                                                            size: "icon",
                                                                                            className: "shrink-0",
                                                                                            onClick: ()=>{
                                                                                                setAddMetaContext({
                                                                                                    type: "subject"
                                                                                                }); // "subject" type is used for Category creation
                                                                                                setAddMetaName(defaultAddMetaName(subjectEditName, parsedCategoryName));
                                                                                                setAddMetaProductId("");
                                                                                                setAddMetaError(null);
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                                className: "h-4 w-4"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1904,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1890,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1851,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: subjectEditName,
                                                                                    onChange: (e)=>setSubjectEditName(e.target.value),
                                                                                    placeholder: "Edit selected category name",
                                                                                    className: "mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1907,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-end mt-1",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "outline",
                                                                                        disabled: !metadata.categoryId && !metadata.productTagId && !(metadata.productTagIds && metadata.productTagIds[0]),
                                                                                        onClick: handleUpdateSubjectName,
                                                                                        children: "Save Category"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1915,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1914,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 1847,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "Product"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1927,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-2 mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                            className: "min-w-0 flex-1",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                                                value: metadata.productId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                onValueChange: (v)=>setMetadata((prev)=>({
                                                                                                            ...prev,
                                                                                                            productId: v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? undefined : v
                                                                                                        })),
                                                                                                disabled: loadingProducts,
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                                        className: "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 [&>span]:line-clamp-1",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                                            placeholder: "Select Product...",
                                                                                                            children: resolveSelectLabel(metadata.productId, products, parsedProductName, "Select Product...")
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                            lineNumber: 1943,
                                                                                                            columnNumber: 35
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 1942,
                                                                                                        columnNumber: 33
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                                        position: "popper",
                                                                                                        className: "w-[var(--radix-select-trigger-width)]",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                                className: "text-muted-foreground",
                                                                                                                children: "Select Product..."
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                lineNumber: 1953,
                                                                                                                columnNumber: 35
                                                                                                            }, this),
                                                                                                            products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                    value: p.id,
                                                                                                                    children: p.name
                                                                                                                }, p.id, false, {
                                                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                    lineNumber: 1957,
                                                                                                                    columnNumber: 37
                                                                                                                }, this))
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 1952,
                                                                                                        columnNumber: 33
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1932,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1931,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                            type: "button",
                                                                                            variant: "outline",
                                                                                            size: "icon",
                                                                                            className: "shrink-0",
                                                                                            onClick: ()=>{
                                                                                                setAddMetaContext({
                                                                                                    type: "product"
                                                                                                });
                                                                                                setAddMetaName(defaultAddMetaName(productEditName, parsedProductName));
                                                                                                setAddMetaError(null);
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                                className: "h-4 w-4"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 1977,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 1964,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1930,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: productEditName,
                                                                                    onChange: (e)=>setProductEditName(e.target.value),
                                                                                    placeholder: "Edit selected product name",
                                                                                    className: "mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1980,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-end mt-1",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "outline",
                                                                                        disabled: !metadata.productId,
                                                                                        onClick: handleUpdateProductName,
                                                                                        children: "Save Product"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 1988,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 1987,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 1926,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "System"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2000,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-2 mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                            className: "min-w-0 flex-1",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                                                value: metadata.systemId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                onValueChange: (v)=>handleSystemChange(v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v),
                                                                                                disabled: loadingSystems,
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                                        className: "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 [&>span]:line-clamp-1",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                                            placeholder: "Select System...",
                                                                                                            children: resolveSelectLabel(metadata.systemId, chapters, parsedSystemName, "Select System...")
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                            lineNumber: 2013,
                                                                                                            columnNumber: 35
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2012,
                                                                                                        columnNumber: 33
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                                        position: "popper",
                                                                                                        className: "w-[var(--radix-select-trigger-width)]",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                                className: "text-muted-foreground",
                                                                                                                children: "Select System..."
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                lineNumber: 2023,
                                                                                                                columnNumber: 35
                                                                                                            }, this),
                                                                                                            chapters.map((chapter)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                    value: chapter.id,
                                                                                                                    children: chapter.name
                                                                                                                }, chapter.id, false, {
                                                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                    lineNumber: 2027,
                                                                                                                    columnNumber: 37
                                                                                                                }, this))
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2022,
                                                                                                        columnNumber: 33
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2005,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2004,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                            type: "button",
                                                                                            variant: "outline",
                                                                                            size: "icon",
                                                                                            className: "shrink-0",
                                                                                            onClick: ()=>{
                                                                                                setAddMetaContext({
                                                                                                    type: "chapter"
                                                                                                });
                                                                                                setAddMetaName(defaultAddMetaName(systemEditName, parsedSystemName));
                                                                                                setAddMetaProductId(metadata.productId || products[0]?.id || "");
                                                                                                setAddMetaError(null);
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                                className: "h-4 w-4"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2048,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2034,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2003,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: systemEditName,
                                                                                    onChange: (e)=>setSystemEditName(e.target.value),
                                                                                    placeholder: "Edit selected system name",
                                                                                    className: "mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2051,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-end mt-1",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "outline",
                                                                                        disabled: !metadata.systemId,
                                                                                        onClick: handleUpdateSystemName,
                                                                                        children: "Save System"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 2059,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2058,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 1999,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "Topic"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2071,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-2 mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                            className: "min-w-0 flex-1",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                                                value: metadata.topicId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                onValueChange: (v)=>handleTopicChange(v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v),
                                                                                                disabled: loadingTopics || !metadata.systemId,
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                                        className: "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 [&>span]:line-clamp-1",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                                            placeholder: "Select Topic...",
                                                                                                            children: resolveSelectLabel(metadata.topicId, topics, parsedTopicName, "Select Topic...")
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                            lineNumber: 2084,
                                                                                                            columnNumber: 35
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2083,
                                                                                                        columnNumber: 33
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                                        position: "popper",
                                                                                                        className: "w-[var(--radix-select-trigger-width)]",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                                className: "text-muted-foreground",
                                                                                                                children: "Select Topic..."
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                lineNumber: 2094,
                                                                                                                columnNumber: 35
                                                                                                            }, this),
                                                                                                            topics.map((topic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                    value: topic.id,
                                                                                                                    children: topic.name
                                                                                                                }, topic.id, false, {
                                                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                    lineNumber: 2098,
                                                                                                                    columnNumber: 37
                                                                                                                }, this))
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2093,
                                                                                                        columnNumber: 33
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2076,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2075,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                            type: "button",
                                                                                            variant: "outline",
                                                                                            size: "icon",
                                                                                            className: "shrink-0",
                                                                                            disabled: !metadata.systemId && !parsedSystemName,
                                                                                            title: !metadata.systemId && !parsedSystemName ? "Select system first" : "Add topic to database",
                                                                                            onClick: ()=>{
                                                                                                setAddMetaContext({
                                                                                                    type: "topic"
                                                                                                });
                                                                                                setAddMetaName(defaultAddMetaName(topicEditName, parsedTopicName));
                                                                                                setAddMetaError(null);
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                                className: "h-4 w-4"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2124,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2105,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2074,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: topicEditName,
                                                                                    onChange: (e)=>setTopicEditName(e.target.value),
                                                                                    placeholder: "Edit selected topic name",
                                                                                    className: "mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2127,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-end mt-1",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "outline",
                                                                                        disabled: !metadata.topicId,
                                                                                        onClick: handleUpdateTopicName,
                                                                                        children: "Save Topic"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 2135,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2134,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                !metadata.systemId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                                    className: "text-xs text-muted-foreground dark:text-gray-400 mt-1",
                                                                                    children: "Select System first"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2145,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2070,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "Subtopic (optional)"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2150,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-2 mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                            className: "min-w-0 flex-1",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                                                value: metadata.subtopicId || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                onValueChange: (v)=>handleSubtopicChange(v === __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"] ? "" : v),
                                                                                                disabled: loadingSubtopics || !metadata.topicId,
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                                        className: "h-9 w-full min-w-0 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-xs focus:ring-2 focus:ring-primary/50 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 [&>span]:line-clamp-1",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                                            placeholder: "Select Subtopic...",
                                                                                                            children: resolveSelectLabel(metadata.subtopicId, subtopics, parsedSubtopicName, "Select Subtopic...")
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                            lineNumber: 2163,
                                                                                                            columnNumber: 35
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2162,
                                                                                                        columnNumber: 33
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                                        position: "popper",
                                                                                                        className: "w-[var(--radix-select-trigger-width)]",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                value: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SELECT_EMPTY_VALUE"],
                                                                                                                className: "text-muted-foreground",
                                                                                                                children: "Select Subtopic..."
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                lineNumber: 2173,
                                                                                                                columnNumber: 35
                                                                                                            }, this),
                                                                                                            subtopics.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                                    value: s.id,
                                                                                                                    children: s.name
                                                                                                                }, s.id, false, {
                                                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                                    lineNumber: 2177,
                                                                                                                    columnNumber: 37
                                                                                                                }, this))
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                        lineNumber: 2172,
                                                                                                        columnNumber: 33
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2155,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2154,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                            type: "button",
                                                                                            variant: "outline",
                                                                                            size: "icon",
                                                                                            className: "shrink-0",
                                                                                            disabled: !metadata.topicId && !parsedTopicName,
                                                                                            title: !metadata.topicId && !parsedTopicName ? "Select topic first" : "Add subtopic to database",
                                                                                            onClick: ()=>{
                                                                                                setAddMetaContext({
                                                                                                    type: "subtopic"
                                                                                                });
                                                                                                setAddMetaName(defaultAddMetaName(subtopicEditName, parsedSubtopicName));
                                                                                                setAddMetaError(null);
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                                className: "h-4 w-4"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                                lineNumber: 2203,
                                                                                                columnNumber: 31
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                            lineNumber: 2184,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2153,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: subtopicEditName,
                                                                                    onChange: (e)=>setSubtopicEditName(e.target.value),
                                                                                    placeholder: "Edit selected subtopic name",
                                                                                    className: "mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2206,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-end mt-1",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        type: "button",
                                                                                        variant: "outline",
                                                                                        disabled: !metadata.subtopicId,
                                                                                        onClick: handleUpdateSubtopicName,
                                                                                        children: "Save Subtopic"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                        lineNumber: 2214,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2213,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                !metadata.topicId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                                    className: "text-xs text-muted-foreground dark:text-gray-400 mt-1",
                                                                                    children: "Select Topic first"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2224,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2149,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                                    className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                                    children: "MCQ Title"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2229,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: metadata.title || "",
                                                                                    onChange: (e)=>setMetadata((prev)=>({
                                                                                                ...prev,
                                                                                                title: e.target.value || undefined
                                                                                            })),
                                                                                    placeholder: "Enter MCQ title",
                                                                                    className: "w-full px-3 py-2 text-sm rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                                    lineNumber: 2232,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2228,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                    lineNumber: 1845,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "mt-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs font-semibold text-muted-foreground dark:text-gray-300 uppercase tracking-wide mb-1",
                                                                            children: "Tags"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2243,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            value: tagsInputValue,
                                                                            onChange: (e)=>{
                                                                                const v = e.target.value;
                                                                                setTagsInputValue(v);
                                                                                const arr = v.split(",").map((t)=>t.trim()).filter(Boolean);
                                                                                setMetadata((prev)=>({
                                                                                        ...prev,
                                                                                        tags: arr
                                                                                    }));
                                                                            },
                                                                            placeholder: "e.g. CAH, Congenital Adrenal Hyperplasia, Enzyme Deficiency (comma-separated)",
                                                                            className: "w-full px-3 py-2 text-sm rounded-lg border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-foreground dark:text-gray-100 placeholder-muted-foreground dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2246,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs text-muted-foreground dark:text-gray-400 mt-1",
                                                                            children: "Free-text labels for this question. Shown in the question list."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                            lineNumber: 2258,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                                    lineNumber: 2242,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                            lineNumber: 1844,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                    lineNumber: 1806,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                                lineNumber: 1805,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 1774,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 1773,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 1772,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                        lineNumber: 1570,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 border-t p-4 bg-background dark:bg-gray-900 border-border dark:border-gray-700",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                        className: "text-sm font-semibold text-foreground dark:text-gray-100",
                                        children: "Preview (Editable)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 2271,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground dark:text-gray-400",
                                        children: "This preview syncs bidirectionally with the explanation above"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 2272,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 2270,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "border rounded-lg p-4 bg-card/60 dark:bg-gray-800/60 backdrop-blur-sm border-border dark:border-gray-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$EditablePreview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    blocks: mainExplanationBlocks,
                                    perAnswerExplanations: perAnswerExplanations,
                                    choices: choices,
                                    onChange: (blocks)=>{
                                        setMainExplanationBlocks(blocks);
                                    },
                                    onPerAnswerChange: (choiceLabel, blocks)=>{
                                        setPerAnswerExplanations((prev)=>({
                                                ...prev,
                                                [choiceLabel]: blocks
                                            }));
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2275,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 2274,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                        lineNumber: 2269,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 1569,
                columnNumber: 7
            }, this),
            addMetaContext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "bg-background dark:bg-gray-900 rounded-lg shadow-xl max-w-sm w-full p-4 border border-border",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                            className: "text-sm font-semibold mb-3",
                            children: [
                                addMetaContext.type === "subject" && "Add Subject",
                                addMetaContext.type === "product" && "Add Product",
                                addMetaContext.type === "chapter" && "Add System",
                                addMetaContext.type === "topic" && "Add Topic",
                                addMetaContext.type === "subtopic" && "Add Subtopic"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 2297,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            className: "text-xs font-medium block mb-1",
                                            children: "Name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                            lineNumber: 2306,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            className: "w-full p-2 border rounded text-sm",
                                            value: addMetaName,
                                            onChange: (e)=>setAddMetaName(e.target.value),
                                            placeholder: addMetaContext.type === "subject" ? "New subject name" : addMetaContext.type === "product" ? "New product name" : addMetaContext.type === "chapter" ? "New system name" : addMetaContext.type === "subtopic" ? "New subtopic name" : "New topic name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                            lineNumber: 2307,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2305,
                                    columnNumber: 15
                                }, this),
                                addMetaError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-red-600",
                                    children: addMetaError
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2325,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 2304,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 mt-4 justify-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "sm",
                                    onClick: ()=>{
                                        setAddMetaContext(null);
                                        setAddMetaError(null);
                                    },
                                    disabled: addMetaLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2328,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    onClick: handleAddMetaSubmit,
                                    disabled: addMetaLoading,
                                    children: addMetaLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                        className: "h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                        lineNumber: 2340,
                                        columnNumber: 35
                                    }, this) : "Create"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2339,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 2327,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                    lineNumber: 2296,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 2295,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$MetadataModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showMetadataModal,
                onClose: ()=>setShowMetadataModal(false),
                onSave: (newMetadata)=>{
                    const chapter = chapters.find((c)=>c.id === newMetadata.systemId);
                    const derivedProductId = chapter?.productId || chapter?.product?.id;
                    setMetadata((prev)=>({
                            ...prev,
                            ...newMetadata,
                            productId: derivedProductId || prev.productId
                        }));
                },
                initialMetadata: metadata
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 2346,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$ImageUploadModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showImageModal,
                onClose: ()=>{
                    setShowImageModal(false);
                    setImageModalContext(null);
                },
                onUpload: handleInsertImage
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 2356,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$LinkModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showLinkModal,
                onClose: ()=>{
                    setShowLinkModal(false);
                    setImageModalContext(null);
                },
                onSubmit: handleInsertLink
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 2364,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: !!alreadyExistsMessage,
                onOpenChange: (open)=>{
                    if (!open) setAlreadyExistsMessage(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    children: "Already exists"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2376,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    children: alreadyExistsMessage
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                    lineNumber: 2377,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 2375,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                onClick: ()=>setAlreadyExistsMessage(null),
                                children: "OK"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                                lineNumber: 2382,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                            lineNumber: 2381,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                    lineNumber: 2374,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
                lineNumber: 2373,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx",
        lineNumber: 1472,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=frontent-next_src_app_components_question-generator_unified-editor_62de66db._.js.map