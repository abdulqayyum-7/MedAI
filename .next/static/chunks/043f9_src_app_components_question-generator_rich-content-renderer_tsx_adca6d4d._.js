(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RichContentRenderer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react-markdown/lib/index.js [client] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/remark-gfm/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$raw$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/rehype-raw/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$sanitize$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/rehype-sanitize/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/hast-util-sanitize/lib/schema.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$unified$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/unified/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$parse$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/rehype-parse/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$stringify$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/rehype-stringify/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$parse$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/remark-parse/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$rehype$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/remark-rehype/lib/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/external-link.js [client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/stem-blocks-utils.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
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
const PreviewImageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function PreviewImageLightbox(param) {
    let { url, onClose } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: !!url,
        onOpenChange: (open)=>!open && onClose(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "max-w-[min(95vw,1200px)] w-auto max-h-[95vh] overflow-hidden p-2 sm:max-w-[min(95vw,1200px)]",
            showCloseButton: true,
            children: url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: url,
                alt: "Image preview",
                className: "mx-auto max-h-[85vh] max-w-full rounded-md object-contain"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 48,
                columnNumber: 11
            }, this) : null
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c = PreviewImageLightbox;
function RichContentRenderer(param) {
    let { content, perAnswerExplanations = {}, options = [], selectedAnswer = null, stemMode = false } = param;
    _s();
    const [isDark, setIsDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [previewImageUrl, setPreviewImageUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RichContentRenderer.useEffect": ()=>{
            const checkDarkMode = {
                "RichContentRenderer.useEffect.checkDarkMode": ()=>{
                    setIsDark(document.documentElement.classList.contains("dark"));
                }
            }["RichContentRenderer.useEffect.checkDarkMode"];
            checkDarkMode();
            const observer = new MutationObserver(checkDarkMode);
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: [
                    "class"
                ]
            });
            return ({
                "RichContentRenderer.useEffect": ()=>observer.disconnect()
            })["RichContentRenderer.useEffect"];
        }
    }["RichContentRenderer.useEffect"], []);
    // Sort content by order if order field exists to preserve markdown file structure
    const sortedContent = Array.isArray(content) ? [
        ...content
    ].sort((a, b)=>{
        const orderA = typeof a.order === "number" ? a.order : 999;
        const orderB = typeof b.order === "number" ? b.order : 999;
        return orderA - orderB;
    }) : content;
    const renderedContent = sortedContent.map((item)=>{
        switch(item.type){
            case "text":
                return renderMarkdown(item, isDark, stemMode);
            case "table":
                return renderTable(item, isDark);
            case "images":
            case "image":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RenderImages, {
                    item: item
                }, item.id, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 93,
                    columnNumber: 18
                }, this);
            case "internal-link":
                return renderInternalLink(item);
            case "external-link":
                return renderExternalLink(item);
            case "per-answer-explanation":
                return renderPerAnswerExplanations(item, perAnswerExplanations, options, selectedAnswer);
            default:
                return null;
        }
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PreviewImageContext.Provider, {
        value: setPreviewImageUrl,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-1",
                children: renderedContent
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PreviewImageLightbox, {
                url: previewImageUrl,
                onClose: ()=>setPreviewImageUrl(null)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
_s(RichContentRenderer, "ouN6ro8i00MJqjUBBk3yCCi4unQ=");
_c1 = RichContentRenderer;
function renderInternalLink(item) {
    const { linkText, targetId, targetType, description } = item.data || {};
    if (!linkText || !targetId) {
        return null;
    }
    const href = "/".concat(targetType === 'question' ? 'question-generator' : 'content', "/").concat(targetType, "/").concat(targetId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-1 p-1 border border-primary/30 dark:border-primary/40 rounded-lg bg-primary/5 dark:bg-primary/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: href,
                className: "inline-flex items-center gap-1 text-primary hover:text-primary/80 font-semibold transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "🔗"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: linkText
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground dark:text-gray-400 mt-0.5",
                children: description
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 133,
                columnNumber: 9
            }, this)
        ]
    }, item.id, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
function renderExternalLink(item) {
    const { url, linkText, description, openInNewTab } = item.data || {};
    if (!url || !linkText) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-1 p-1 border border-blue-500/30 dark:border-blue-500/40 rounded-lg bg-blue-500/5 dark:bg-blue-500/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: url,
                target: openInNewTab !== false ? "_blank" : undefined,
                rel: openInNewTab !== false ? "noopener noreferrer" : undefined,
                className: "inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "🌐"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: linkText
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-muted-foreground dark:text-gray-400 mt-0.5",
                children: description
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 159,
                columnNumber: 9
            }, this)
        ]
    }, item.id, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 147,
        columnNumber: 5
    }, this);
}
// Helper function to fix list item formatting by removing <p> tags inside <li>
function fixListItemFormatting(html) {
    // Use a more robust approach to handle nested elements
    // This regex pattern matches <p> tags inside <li> and removes them while preserving content
    let result = html;
    // First, handle cases with multiple <p> tags in a single <li>
    result = result.replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi, (match, liAttrs, content)=>{
        // Remove all <p> tags and their closing tags, preserving content
        let cleaned = content.replace(/<p[^>]*>/gi, '') // Remove opening <p> tags
        .replace(/<\/p>/gi, '') // Remove closing </p> tags
        .replace(/\n\s*\n\s*/g, ' ') // Replace multiple newlines with single space
        .replace(/^\s+|\s+$/g, '') // Trim leading/trailing whitespace
        .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
        ;
        return "<li".concat(liAttrs || '', ">").concat(cleaned, "</li>");
    });
    // Also handle cases where there might be text before or after the <p> tag
    result = result.replace(/<li([^>]*)>([^<]*)<p([^>]*)>([\s\S]*?)<\/p>([^<]*)<\/li>/gi, (match, liAttrs, before, pAttrs, content, after)=>{
        const cleanedBefore = (before || '').trim().replace(/\s+/g, ' ');
        const cleanedContent = content.replace(/^\s+|\s+$/g, '').replace(/\n\s*/g, ' ').replace(/\s+/g, ' ');
        const cleanedAfter = (after || '').trim().replace(/\s+/g, ' ');
        return "<li".concat(liAttrs || '', ">").concat(cleanedBefore).concat(cleanedContent).concat(cleanedAfter, "</li>");
    });
    // Handle cases where <li> contains only whitespace and a <p> tag (common in markdown conversion)
    result = result.replace(/<li([^>]*)>\s*\n\s*<p([^>]*)>([\s\S]*?)<\/p>\s*\n\s*<\/li>/gi, (match, liAttrs, pAttrs, content)=>{
        const cleanedContent = content.replace(/^\s+|\s+$/g, '').replace(/\n\s*/g, ' ').replace(/\s+/g, ' ');
        return "<li".concat(liAttrs || '', ">").concat(cleanedContent, "</li>");
    });
    // Final pass: remove any remaining block-level elements that might cause line breaks
    // But preserve nested lists (ul, ol) and other important elements
    result = result.replace(/<li([^>]*)>\s*<div[^>]*>([\s\S]*?)<\/div>\s*<\/li>/gi, (match, liAttrs, content)=>{
        const cleanedContent = content.replace(/^\s+|\s+$/g, '').replace(/\n\s*/g, ' ').replace(/\s+/g, ' ');
        return "<li".concat(liAttrs || '', ">").concat(cleanedContent, "</li>");
    });
    return result;
}
// Component to render HTML with sanitization
function HtmlRenderer(param) {
    let { html, itemId, paragraphFlow = "pre-wrap" } = param;
    _s1();
    const [sanitizedHtml, setSanitizedHtml] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(html);
    const openPreviewImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(PreviewImageContext);
    const handlePreviewImageClick = (event)=>{
        const target = event.target;
        if (target.closest("a")) return;
        const img = target.closest("img");
        if (!img) return;
        const src = img.getAttribute("src");
        if (src && openPreviewImage) {
            event.preventDefault();
            openPreviewImage(src);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HtmlRenderer.useEffect": ()=>{
            // Sanitize HTML using unified pipeline
            const sanitizeHtml = {
                "HtmlRenderer.useEffect.sanitizeHtml": async ()=>{
                    // First, merge any split ordered lists caused by images
                    let processedHtml = mergeSplitOrderedLists(html);
                    // Then, fix list item formatting
                    const fixedHtml = fixListItemFormatting(processedHtml);
                    // Don't remove empty table rows - this might interfere with merged cells
                    // The empty rows removal was causing issues with colspan/rowspan
                    const cleanedHtml = fixedHtml;
                    // IMPORTANT: Tables created inside TipTap text blocks rely heavily on inline styles
                    // (especially text colors). rehype-sanitize can strip or rewrite these styles,
                    // which breaks preview parity with edit mode. Since this HTML is authored via
                    // our editor, we treat it as trusted and skip sanitization for table-containing
                    // fragments to preserve styling exactly.
                    if (cleanedHtml.includes("<table")) {
                        setSanitizedHtml(cleanedHtml);
                        return;
                    }
                    // Use a very permissive schema that preserves all table attributes
                    // The HTML comes from Tiptap which is trusted, we just need basic XSS protection
                    const permissiveSchema = {
                        tagNames: [
                            "table",
                            "thead",
                            "tbody",
                            "tfoot",
                            "tr",
                            "th",
                            "td",
                            "p",
                            "div",
                            "span",
                            "strong",
                            "em",
                            "u",
                            "s",
                            "strike",
                            "code",
                            "pre",
                            "mark",
                            "ul",
                            "ol",
                            "li",
                            "br",
                            "hr",
                            "h1",
                            "h2",
                            "h3",
                            "h4",
                            "h5",
                            "h6",
                            "a",
                            "img",
                            "blockquote",
                            "figure",
                            "figcaption"
                        ],
                        attributes: {
                            table: [
                                "className",
                                "style",
                                "border",
                                "cellpadding",
                                "cellspacing"
                            ],
                            thead: [
                                "className",
                                "style"
                            ],
                            tbody: [
                                "className",
                                "style"
                            ],
                            tfoot: [
                                "className",
                                "style"
                            ],
                            tr: [
                                "className",
                                "style"
                            ],
                            // Explicitly allow both lowercase and camelCase for colspan/rowspan
                            th: [
                                "className",
                                "style",
                                "colspan",
                                "rowspan",
                                "colSpan",
                                "rowSpan",
                                "data-text-align",
                                "data-background-color",
                                "data-border-color",
                                "align",
                                "valign"
                            ],
                            td: [
                                "className",
                                "style",
                                "colspan",
                                "rowspan",
                                "colSpan",
                                "rowSpan",
                                "data-text-align",
                                "data-background-color",
                                "data-border-color",
                                "align",
                                "valign"
                            ],
                            p: [
                                "className",
                                "style"
                            ],
                            div: [
                                "className",
                                "style"
                            ],
                            span: [
                                "className",
                                "style",
                                "data-color"
                            ],
                            strong: [
                                "className",
                                "style"
                            ],
                            em: [
                                "className",
                                "style"
                            ],
                            u: [
                                "className",
                                "style"
                            ],
                            s: [
                                "className",
                                "style"
                            ],
                            strike: [
                                "className",
                                "style"
                            ],
                            code: [
                                "className",
                                "style"
                            ],
                            pre: [
                                "className",
                                "style"
                            ],
                            mark: [
                                "className",
                                "style",
                                "data-color"
                            ],
                            ul: [
                                "className",
                                "style"
                            ],
                            ol: [
                                "className",
                                "style",
                                "start"
                            ],
                            li: [
                                "className",
                                "style"
                            ],
                            br: [
                                "className",
                                "style"
                            ],
                            hr: [
                                "className",
                                "style"
                            ],
                            h1: [
                                "className",
                                "style"
                            ],
                            h2: [
                                "className",
                                "style"
                            ],
                            h3: [
                                "className",
                                "style"
                            ],
                            h4: [
                                "className",
                                "style"
                            ],
                            h5: [
                                "className",
                                "style"
                            ],
                            h6: [
                                "className",
                                "style"
                            ],
                            a: [
                                "href",
                                "target",
                                "rel",
                                "className",
                                "style"
                            ],
                            img: [
                                "src",
                                "alt",
                                "title",
                                "className",
                                "style",
                                "width",
                                "height"
                            ],
                            figure: [
                                "className",
                                "style"
                            ],
                            figcaption: [
                                "className",
                                "style"
                            ],
                            blockquote: [
                                "className",
                                "style"
                            ],
                            "*": [
                                "className",
                                "style"
                            ]
                        },
                        strip: []
                    };
                    try {
                        // Only sanitize for security, don't modify the HTML structure or styles
                        const file = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$unified$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$parse$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            fragment: true
                        }).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$sanitize$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], permissiveSchema).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$stringify$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            allowDangerousHtml: true
                        }).process(cleanedHtml);
                        // Fix list items again after sanitization (in case sanitization re-added <p> tags)
                        // Run multiple times to catch nested cases
                        let finalHtml = fixListItemFormatting(String(file));
                        finalHtml = fixListItemFormatting(finalHtml); // Run again to catch any remaining cases
                        // If sanitization stripped inline text colors (common issue), prefer the trusted TipTap HTML.
                        // Highlighter (background-color) already works, but text color must be preserved too.
                        const sourceHasInlineColor = /style\s*=\s*["'][^"']*color\s*:/i.test(cleanedHtml) || /color\s*:\s*#/i.test(cleanedHtml);
                        const sanitizedHasInlineColor = /style\s*=\s*["'][^"']*color\s*:/i.test(finalHtml) || /color\s*:\s*#/i.test(finalHtml);
                        if (sourceHasInlineColor && !sanitizedHasInlineColor) {
                            finalHtml = cleanedHtml;
                        }
                        // Debug: Log the HTML after sanitization to check if colspan/rowspan are preserved
                        if ("TURBOPACK compile-time truthy", 1) {
                            const hasColspanAfter = finalHtml.includes('colspan') || finalHtml.includes('colSpan');
                            const hasRowspanAfter = finalHtml.includes('rowspan') || finalHtml.includes('rowSpan');
                            if ((cleanedHtml.includes('colspan') || cleanedHtml.includes('colSpan')) && !hasColspanAfter) {
                            // Colspan was removed during sanitization
                            }
                            if ((cleanedHtml.includes('rowspan') || cleanedHtml.includes('rowSpan')) && !hasRowspanAfter) {
                                console.warn("[HtmlRenderer] rowspan was removed during sanitization!");
                            }
                        }
                        setSanitizedHtml(finalHtml);
                    } catch (error) {
                        console.error("Error sanitizing HTML:", error);
                        // If sanitization fails, use original HTML (it's from Tiptap which is trusted)
                        // Fallback to original HTML with list formatting fixed
                        setSanitizedHtml(fixListItemFormatting(html));
                    }
                }
            }["HtmlRenderer.useEffect.sanitizeHtml"];
            sanitizeHtml();
        }
    }["HtmlRenderer.useEffect"], [
        html
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: "\n          /* TextStyle helpers (font family / size) - keep renderer output consistent with the editor */\n          .html-content-".concat(itemId, " .tiptap-ff-arial { font-family: Arial, sans-serif; }\n          .html-content-").concat(itemId, ' .tiptap-ff-times-new-roman { font-family: "Times New Roman", Times, serif; }\n          .html-content-').concat(itemId, ' .tiptap-ff-courier-new { font-family: "Courier New", Courier, monospace; }\n          .html-content-').concat(itemId, " .tiptap-ff-georgia { font-family: Georgia, serif; }\n          .html-content-").concat(itemId, " .tiptap-ff-verdana { font-family: Verdana, Geneva, sans-serif; }\n          .html-content-").concat(itemId, " .tiptap-ff-helvetica { font-family: Helvetica, Arial, sans-serif; }\n          .html-content-").concat(itemId, ' .tiptap-ff-comic-sans-ms { font-family: "Comic Sans MS", "Comic Sans", cursive; }\n          .html-content-').concat(itemId, ' .tiptap-ff-trebuchet-ms { font-family: "Trebuchet MS", Helvetica, sans-serif; }\n\n          .html-content-').concat(itemId, " .tiptap-fs-8 { font-size: 8px; }\n          .html-content-").concat(itemId, " .tiptap-fs-9 { font-size: 9px; }\n          .html-content-").concat(itemId, " .tiptap-fs-10 { font-size: 10px; }\n          .html-content-").concat(itemId, " .tiptap-fs-11 { font-size: 11px; }\n          .html-content-").concat(itemId, " .tiptap-fs-12 { font-size: 12px; }\n          .html-content-").concat(itemId, " .tiptap-fs-14 { font-size: 14px; }\n          .html-content-").concat(itemId, " .tiptap-fs-16 { font-size: 16px; }\n          .html-content-").concat(itemId, " .tiptap-fs-18 { font-size: 18px; }\n          .html-content-").concat(itemId, " .tiptap-fs-20 { font-size: 20px; }\n          .html-content-").concat(itemId, " .tiptap-fs-24 { font-size: 24px; }\n          .html-content-").concat(itemId, " .tiptap-fs-28 { font-size: 28px; }\n          .html-content-").concat(itemId, " .tiptap-fs-32 { font-size: 32px; }\n          .html-content-").concat(itemId, " .tiptap-fs-36 { font-size: 36px; }\n          .html-content-").concat(itemId, " .tiptap-fs-48 { font-size: 48px; }\n          .html-content-").concat(itemId, " .tiptap-fs-72 { font-size: 72px; }\n\n          .html-content-").concat(itemId, " table,\n          .html-content-").concat(itemId, " table * {\n            box-sizing: border-box !important;\n          }\n          .html-content-").concat(itemId, " table {\n            border: 3px solid #6b7280 !important;\n            border-collapse: collapse !important;\n            border-spacing: 0 !important;\n            width: 100% !important;\n            min-width: 100% !important;\n            display: table !important;\n            margin: 16px 0 !important;\n            background-color: #ffffff !important;\n          }\n          .dark .html-content-").concat(itemId, " table {\n            border-color: #9ca3af !important;\n            background-color: #1f2937 !important;\n          }\n          .html-content-").concat(itemId, " table tr,\n          .html-content-").concat(itemId, " table thead tr,\n          .html-content-").concat(itemId, " table tbody tr {\n            border: 2px solid #6b7280 !important;\n            border-top: 2px solid #6b7280 !important;\n            border-bottom: 2px solid #6b7280 !important;\n            display: table-row !important;\n          }\n          .dark .html-content-").concat(itemId, " table tr,\n          .dark .html-content-").concat(itemId, " table thead tr,\n          .dark .html-content-").concat(itemId, " table tbody tr {\n            border-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table thead tr {\n            border-bottom: 3px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table thead tr {\n            border-bottom-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table tbody tr {\n            border-bottom: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table tbody tr {\n            border-bottom-color: #9ca3af !important;\n          }\n          /* Use the same table styles as edit mode (ProseMirror) */\n          .html-content-").concat(itemId, " table {\n            table-layout: fixed;\n            width: 100%;\n            border-collapse: collapse !important;\n            border-spacing: 0 !important;\n            border: 3px solid #6b7280 !important;\n            margin: 16px 0;\n            background-color: #ffffff !important;\n            display: table !important;\n          }\n          .dark .html-content-").concat(itemId, " table {\n            border-color: #9ca3af !important;\n            background-color: #1f2937 !important;\n          }\n          .html-content-").concat(itemId, " table tr {\n            border: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table tr {\n            border-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table th,\n          .html-content-").concat(itemId, " table td {\n            border: 2px solid #6b7280 !important;\n            border-top: 2px solid #6b7280 !important;\n            border-left: 2px solid #6b7280 !important;\n            border-right: 2px solid #6b7280 !important;\n            border-bottom: 2px solid #6b7280 !important;\n            padding: 8px 12px !important;\n            vertical-align: top;\n            min-width: 100px !important;\n            min-height: 40px !important;\n            position: relative;\n            background-color: #ffffff !important;\n            /* Never override text color: users may set per-cell or inline text colors */\n            font-family: inherit;\n            display: table-cell !important;\n          }\n          .dark .html-content-").concat(itemId, " table th,\n          .dark .html-content-").concat(itemId, " table td {\n            border-color: #9ca3af !important;\n            background-color: #1f2937 !important;\n            font-family: inherit;\n          }\n          .html-content-").concat(itemId, " table th {\n            border-bottom: 3px solid #6b7280 !important;\n            background-color: #f3f4f6 !important;\n            font-weight: 600;\n          }\n          .dark .html-content-").concat(itemId, " table th {\n            border-color: #9ca3af !important;\n            border-bottom: 3px solid #9ca3af !important;\n            background-color: #374151 !important;\n          }\n          .html-content-").concat(itemId, " table th p,\n          .html-content-").concat(itemId, " table td p {\n            margin: 0;\n            min-height: 1.5em;\n          }\n          /* Handle merged cells - same as edit mode */\n          .html-content-").concat(itemId, " table th[colspan] + th,\n          .html-content-").concat(itemId, " table td[colspan] + td,\n          .html-content-").concat(itemId, " table th[colspan] + td,\n          .html-content-").concat(itemId, " table td[colspan] + th {\n            border-left: none !important;\n          }\n          .html-content-").concat(itemId, " table th[colspan],\n          .html-content-").concat(itemId, " table td[colspan] {\n            border-right: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table th[colspan],\n          .dark .html-content-").concat(itemId, " table td[colspan] {\n            border-right-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table th[rowspan],\n          .html-content-").concat(itemId, " table td[rowspan] {\n            border-bottom: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table th[rowspan],\n          .dark .html-content-").concat(itemId, " table td[rowspan] {\n            border-bottom-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table th:first-child,\n          .html-content-").concat(itemId, " table td:first-child {\n            border-left: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table th:first-child,\n          .dark .html-content-").concat(itemId, " table td:first-child {\n            border-left-color: #9ca3af !important;\n          }\n          .html-content-").concat(itemId, " table th:last-child,\n          .html-content-").concat(itemId, " table td:last-child {\n            border-right: 2px solid #6b7280 !important;\n          }\n          .dark .html-content-").concat(itemId, " table th:last-child,\n          .dark .html-content-").concat(itemId, " table td:last-child {\n            border-right-color: #9ca3af !important;\n          }\n          /* Preserve text colors and highlights from inline styles */\n          .html-content-").concat(itemId, ' span[style*="color"],\n          .html-content-').concat(itemId, ' p[style*="color"],\n          .html-content-').concat(itemId, ' div[style*="color"],\n          .html-content-').concat(itemId, ' td[style*="color"],\n          .html-content-').concat(itemId, ' th[style*="color"],\n          .html-content-').concat(itemId, ' mark[style*="color"] {\n            /* Inline styles have higher specificity - colors are preserved */\n          }\n          .html-content-').concat(itemId, ' mark:not([style*="background-color"]) {\n            /* Default highlight color only if no inline style */\n            background-color: #FFFF00;\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n          .html-content-').concat(itemId, ' mark[style*="background-color"] {\n            /* Preserve custom highlight colors from inline styles */\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n          .html-content-').concat(itemId, ' span[style*="background-color"] {\n            /* Preserve highlight colors on spans */\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n\n          /* ============================================\n             LIST STYLING - PREVIEW MODE ONLY\n             Complete rewrite for perfect nested list spacing\n             Maximum specificity to override all other styles\n             ============================================ */\n          \n          /* RESET ALL LIST STYLES FIRST - Maximum specificity */\n          .html-content-').concat(itemId, " ul,\n          .html-content-").concat(itemId, " ol,\n          .html-content-").concat(itemId, " li,\n          .html-content-").concat(itemId, " ul ul,\n          .html-content-").concat(itemId, " ul ol,\n          .html-content-").concat(itemId, " ol ul,\n          .html-content-").concat(itemId, " ol ol,\n          .html-content-").concat(itemId, " li ul,\n          .html-content-").concat(itemId, " li ol,\n          .html-content-").concat(itemId, " li li,\n          .html-content-").concat(itemId, " li li ul,\n          .html-content-").concat(itemId, " li li ol {\n            box-sizing: border-box !important;\n          }\n          \n          /* TOP-LEVEL LISTS - Proper spacing */\n          .html-content-").concat(itemId, " > ul,\n          .html-content-").concat(itemId, " > ol {\n            list-style-position: outside !important;\n            list-style-type: disc !important;\n            margin-top: 0.5rem !important;\n            margin-bottom: 1rem !important;\n            margin-left: 0 !important;\n            margin-right: 0 !important;\n            padding-left: 1.5rem !important;\n            padding-right: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n          }\n          .html-content-").concat(itemId, " > ol {\n            list-style-type: decimal !important;\n          }\n          \n          /* ALL LISTS - Base properties */\n          .html-content-").concat(itemId, " ul {\n            list-style-type: disc !important;\n            list-style-position: outside !important;\n            margin-left: 0 !important;\n            padding-left: 1.5rem !important;\n          }\n          .html-content-").concat(itemId, " ol {\n            list-style-type: decimal !important;\n            list-style-position: outside !important;\n            margin-left: 0 !important;\n            padding-left: 1.5rem !important;\n          }\n          \n          /* Ensure start attribute is respected - don't reset counters */\n          .html-content-").concat(itemId, " ol[start] {\n            counter-reset: none !important;\n          }\n          \n          /* NESTED LISTS - ZERO vertical spacing (this is the key fix) */\n          .html-content-").concat(itemId, " li ul,\n          .html-content-").concat(itemId, " li ol,\n          .html-content-").concat(itemId, " ul ul,\n          .html-content-").concat(itemId, " ul ol,\n          .html-content-").concat(itemId, " ol ul,\n          .html-content-").concat(itemId, " ol ol,\n          .html-content-").concat(itemId, " li li ul,\n          .html-content-").concat(itemId, " li li ol,\n          .html-content-").concat(itemId, " li > ul,\n          .html-content-").concat(itemId, " li > ol {\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n            margin-left: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            padding-left: 1.5rem !important;\n          }\n          \n          /* Deeper nesting - also zero spacing */\n          .html-content-").concat(itemId, " ul ul ul,\n          .html-content-").concat(itemId, " ol ol ol,\n          .html-content-").concat(itemId, " li ul ul,\n          .html-content-").concat(itemId, " li ol ol,\n          .html-content-").concat(itemId, " ul ul ul ul,\n          .html-content-").concat(itemId, " ol ol ol ol,\n          .html-content-").concat(itemId, " li li ul ul,\n          .html-content-").concat(itemId, " li li ol ol {\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n            margin-left: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            padding-left: 1.5rem !important;\n          }\n          \n          /* LIST ITEMS - Consistent spacing at all levels */\n          .html-content-").concat(itemId, " li {\n            display: list-item !important;\n            list-style-position: outside !important;\n            margin-top: 0.5rem !important;\n            margin-bottom: 0.5rem !important;\n            margin-left: 0 !important;\n            padding-left: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            line-height: 1.5 !important;\n          }\n          \n          /* Nested list items - same spacing */\n          .html-content-").concat(itemId, " li li {\n            margin-top: 0.5rem !important;\n            margin-bottom: 0.5rem !important;\n            margin-left: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            padding-left: 0 !important;\n          }\n          \n          /* Deeper nested list items */\n          .html-content-").concat(itemId, " li li li {\n            margin-top: 0.5rem !important;\n            margin-bottom: 0.5rem !important;\n            margin-left: 0 !important;\n            padding-left: 0 !important;\n          }\n          \n          /* Content inside list items - inline to prevent breaks */\n          .html-content-").concat(itemId, " li > p,\n          .html-content-").concat(itemId, " li > div,\n          .html-content-").concat(itemId, " li p,\n          .html-content-").concat(itemId, " li div {\n            display: inline !important;\n            margin: 0 !important;\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n            margin-left: 0 !important;\n            margin-right: 0 !important;\n            padding: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            padding-left: 0 !important;\n            padding-right: 0 !important;\n            line-height: inherit !important;\n          }\n          \n          /* All non-list children - inline */\n          .html-content-").concat(itemId, " li > *:not(ul):not(ol),\n          .html-content-").concat(itemId, " li *:not(ul):not(ol):not(li) {\n            display: inline !important;\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n            margin-left: 0 !important;\n            padding-top: 0 !important;\n            padding-bottom: 0 !important;\n            padding-left: 0 !important;\n          }\n          \n          /* Nested lists - block level, zero vertical spacing */\n          .html-content-").concat(itemId, " li > ul,\n          .html-content-").concat(itemId, " li > ol {\n            display: block !important;\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n            margin-left: 0 !important;\n          }\n          \n          /* Spacing between text and nested list */\n          .html-content-").concat(itemId, " li > *:not(ul):not(ol) + ul,\n          .html-content-").concat(itemId, " li > *:not(ul):not(ol) + ol {\n            margin-top: 0.5rem !important;\n          }\n          \n          /* Spacing after nested list */\n          .html-content-").concat(itemId, " li > ul + *:not(ul):not(ol),\n          .html-content-").concat(itemId, " li > ol + *:not(ul):not(ol) {\n            margin-top: 0.5rem !important;\n          }\n        ")
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 347,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "html-content-".concat(itemId, " max-w-none text-sm text-foreground/90 dark:text-gray-200\n          [&_p]:leading-normal [&_p]:mb-1.5 ").concat(paragraphFlow === "pre-wrap" ? "[&_p]:whitespace-pre-wrap " : "", "[&_p]:text-sm\n          [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-center [&_h1]:text-foreground dark:[&_h1]:text-gray-100 [&_h1]:mt-4 [&_h1]:mb-2 \n          [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-center [&_h2]:text-foreground dark:[&_h2]:text-gray-100 [&_h2]:mt-3 [&_h2]:mb-1.5 \n          [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-center [&_h3]:text-foreground dark:[&_h3]:text-gray-100 [&_h3]:mt-2 [&_h3]:mb-1 \n          [&_h4]:text-sm [&_h4]:font-bold [&_h4]:text-center [&_h4]:text-foreground dark:[&_h4]:text-gray-100 [&_h4]:mt-2 [&_h4]:mb-1 \n          [&_h5]:text-xs [&_h5]:font-bold [&_h5]:text-center [&_h5]:text-foreground dark:[&_h5]:text-gray-100 [&_h5]:mt-1 [&_h5]:mb-0.5 \n          [&_h6]:text-xs [&_h6]:font-bold [&_h6]:text-center [&_h6]:text-foreground dark:[&_h6]:text-gray-100 [&_h6]:mt-1 [&_h6]:mb-0.5 \n          ").concat(paragraphFlow === "pre-wrap" ? "[&_span]:whitespace-pre-wrap " : "", "[&_span]:text-sm\n          [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline \n          [&_code]:bg-muted dark:[&_code]:bg-gray-800 [&_code]:text-foreground dark:[&_code]:text-gray-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono [&_code]:whitespace-pre-wrap \n          [&_pre]:bg-muted dark:[&_pre]:bg-gray-800 [&_pre]:text-foreground dark:[&_pre]:text-gray-100 [&_pre]:p-2 [&_pre]:rounded [&_pre]:overflow-x-auto \n          [&_blockquote]:border-l-4 [&_blockquote]:border-border dark:[&_blockquote]:border-gray-600 [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-sm [&_blockquote]:text-foreground/80 dark:[&_blockquote]:text-gray-300 \n          [&_strong]:font-semibold \n          [&_em]:italic \n          [&_li]:text-sm\n          [&_img]:rounded-lg [&_img]:border [&_img]:border-border dark:[&_img]:border-gray-700 [&_img]:my-2 [&_img]:max-w-full [&_img]:h-auto [&_img]:cursor-pointer"),
                dangerouslySetInnerHTML: {
                    __html: sanitizedHtml
                },
                onClick: handlePreviewImageClick
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 724,
                columnNumber: 7
            }, this)
        ]
    }, itemId, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 346,
        columnNumber: 5
    }, this);
}
_s1(HtmlRenderer, "Sy35QJdiQKLCkRy5GHP5B58TDGg=");
_c2 = HtmlRenderer;
// Helper function to convert markdown to HTML
// Helper function to merge split ordered lists that are separated by images
// This fixes the issue where markdown parser splits lists when images appear between items
// Images are kept OUTSIDE the list (not as list items) but numbering continues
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
        // This pattern matches when we have a closing </ol>, then image/content, then opening <ol>
        // We'll verify it's a top-level list by checking depth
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
            // Calculate the correct start value
            const startValue = itemCount + 1;
            // Add start attribute to the second <ol> to continue numbering
            // Remove existing start attribute if present, then add new one
            let newOpenTag2 = openTag2.replace(/\s+start\s*=\s*["']?\d+["']?/gi, '');
            // Ensure start attribute is properly added with correct syntax
            if (newOpenTag2.endsWith('>')) {
                newOpenTag2 = newOpenTag2.slice(0, -1) + ' start="'.concat(startValue, '">');
            } else {
                newOpenTag2 = newOpenTag2 + ' start="'.concat(startValue, '">');
            }
            changed = true;
            // Return: first list + image content (outside list) + second list with start attribute
            return "".concat(openTag1).concat(listContent1).concat(closeTag1, "\n").concat(cleanImageContent, "\n").concat(newOpenTag2);
        });
        if (result === beforeResult) {
            changed = false;
        }
    }
    return result;
}
async function markdownToHTML(markdown) {
    try {
        if (!markdown || !markdown.trim()) {
            return "<p></p>";
        }
        const file = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$unified$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$parse$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$rehype$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
            allowDangerousHtml: true
        }).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$stringify$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
            allowDangerousHtml: true
        }).process(markdown);
        let html = String(file);
        // Remove any wrapping HTML/body tags if present (unified might add them)
        html = html.replace(/^<html[^>]*>/, '').replace(/<\/html>$/, '');
        html = html.replace(/^<body[^>]*>/, '').replace(/<\/body>$/, '');
        html = html.trim();
        // Fix split ordered lists caused by images between list items
        html = mergeSplitOrderedLists(html);
        // Ensure we have valid HTML
        if (!html || html === "") {
            html = "<p>".concat(markdown.replace(/\n/g, '<br>'), "</p>");
        }
        return html;
    } catch (error) {
        console.error("Error converting markdown to HTML:", error);
        // Fallback: convert markdown to HTML manually
        let fallback = markdown;
        // Convert headings first (before other conversions)
        // Handle headings with optional whitespace: ### Heading or ###Heading
        // H3: ### Heading
        fallback = fallback.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
        // H2: ## Heading
        fallback = fallback.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
        // H1: # Heading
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
                        processedLines.push("<p>".concat(currentParagraph.join(' '), "</p>"));
                        currentParagraph = [];
                    }
                    if (!inList) {
                        processedLines.push('<ul>');
                        inList = true;
                    }
                    processedLines.push("<li>".concat(listMatch[2], "</li>"));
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
                processedLines.push("<p>".concat(currentParagraph.join(' '), "</p>"));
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
            fallback = "<p>".concat(markdown.replace(/\n/g, '<br>'), "</p>");
        }
        return fallback;
    }
}
function renderMarkdown(item) {
    let isDark = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, stemMode = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    var _item_data, _item_data1, _item_data2, _item_data3;
    const paragraphFlow = stemMode ? "normal" : "pre-wrap";
    // Skip rendering if this is a placeholder block that shouldn't be rendered as markdown
    if (((_item_data = item.data) === null || _item_data === void 0 ? void 0 : _item_data.placeholder) === true || ((_item_data1 = item.data) === null || _item_data1 === void 0 ? void 0 : _item_data1.isPerAnswerExplanation) === true) {
        return null;
    }
    // Use HTML, with fallback to markdown conversion if HTML is missing or empty
    const html = (_item_data2 = item.data) === null || _item_data2 === void 0 ? void 0 : _item_data2.html;
    let markdown = ((_item_data3 = item.data) === null || _item_data3 === void 0 ? void 0 : _item_data3.markdown) || "";
    if (stemMode && markdown) markdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["normalizeStemToParagraphs"])(markdown);
    // Check if HTML is valid and not empty
    if (html && typeof html === "string") {
        const trimmedHtml = html.trim();
        // PRIORITY 1: If HTML contains a table, use it directly (don't convert)
        if (trimmedHtml.includes("<table")) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HtmlRenderer, {
                html: html,
                itemId: item.id,
                paragraphFlow: paragraphFlow
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 981,
                columnNumber: 14
            }, this);
        }
        // Only use HTML if it's truly not empty (not just empty tags or whitespace)
        const isEmptyHtml = !trimmedHtml || trimmedHtml === "<p></p>" || trimmedHtml === "<p><br></p>" || trimmedHtml === "<p> </p>" || trimmedHtml === "<p><br/></p>" || trimmedHtml === "<div></div>" || trimmedHtml === "<div><br></div>";
        // Check if HTML contains raw markdown syntax (like **bold**, *italic*, etc.)
        // This happens when markdown was saved as HTML without conversion
        // Extract inner text and check for markdown patterns
        const htmlInnerText = trimmedHtml.replace(/<[^>]+>/g, '').trim();
        // More comprehensive markdown detection: bold, italic, links, lists, tables, etc.
        const markdownPatterns = [
            /\*\*[^*]+\*\*/,
            /\*[^*]+\*/,
            /__[^_]+__/,
            /_[^_]+_/,
            /\[.+\]\(.+\)/,
            /^[-*+]\s/m,
            /^\d+\.\s/m,
            /^#{1,6}\s/m,
            /`[^`]+`/,
            /```[\s\S]*?```/,
            /^\|.+\|/m
        ];
        const containsMarkdownSyntax = markdownPatterns.some((pattern)=>pattern.test(htmlInnerText) || pattern.test(trimmedHtml));
        // If HTML is not empty and doesn't contain markdown syntax, use it
        // Also check if HTML contains colors/highlights - if so, always use HtmlRenderer
        const hasFormatting = !isEmptyHtml && (html.includes("<span") || html.includes("<mark") || html.includes("style="));
        if (!isEmptyHtml && (!containsMarkdownSyntax || hasFormatting)) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HtmlRenderer, {
                html: html,
                itemId: item.id,
                paragraphFlow: paragraphFlow
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1020,
                columnNumber: 14
            }, this);
        }
        // If HTML contains markdown syntax, extract it and convert
        if (!isEmptyHtml && containsMarkdownSyntax) {
            // Prefer the markdown field if it exists, otherwise extract from HTML
            let markdownToConvert = markdown;
            if (!markdownToConvert || !markdownToConvert.trim()) {
                // Extract text content from HTML, preserving line breaks and markdown
                // Remove HTML tags but preserve the text content
                markdownToConvert = trimmedHtml.replace(/<p[^>]*>/gi, '\n') // Convert <p> to newline
                .replace(/<\/p>/gi, '\n') // Convert </p> to newline
                .replace(/<br\s*\/?>/gi, '\n') // Convert <br> to newline
                .replace(/<[^>]+>/g, '') // Remove all other HTML tags
                .replace(/\n\n+/g, '\n\n') // Normalize multiple newlines
                .trim();
            }
            if (markdownToConvert && markdownToConvert.trim()) {
                if (stemMode) markdownToConvert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["normalizeStemToParagraphs"])(markdownToConvert);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkdownToHtmlRenderer, {
                    markdown: markdownToConvert,
                    itemId: item.id,
                    paragraphFlow: paragraphFlow
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 1042,
                    columnNumber: 16
                }, this);
            }
        }
    }
    // Fallback: If HTML is missing or empty but markdown exists, convert it
    if (markdown && typeof markdown === "string" && markdown.trim()) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkdownToHtmlRenderer, {
            markdown: markdown,
            itemId: item.id,
            paragraphFlow: paragraphFlow
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1049,
            columnNumber: 12
        }, this);
    }
    // Debug: Log when content is missing
    if ("TURBOPACK compile-time truthy", 1) {
        console.warn("No HTML or markdown content for block:", {
            id: item.id,
            type: item.type,
            data: item.data
        });
    }
    // Return empty div if no HTML content
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-muted-foreground text-sm italic",
        children: "No content"
    }, item.id, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 1062,
        columnNumber: 10
    }, this);
}
// Component to convert markdown to HTML and render it
function MarkdownToHtmlRenderer(param) {
    let { markdown, itemId, paragraphFlow = "pre-wrap" } = param;
    _s2();
    const [html, setHtml] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkdownToHtmlRenderer.useEffect": ()=>{
            markdownToHTML(markdown).then(setHtml);
        }
    }["MarkdownToHtmlRenderer.useEffect"], [
        markdown
    ]);
    if (!html) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-muted-foreground text-sm italic",
            children: "Loading..."
        }, itemId, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1074,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HtmlRenderer, {
        html: html,
        itemId: itemId,
        paragraphFlow: paragraphFlow
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 1077,
        columnNumber: 10
    }, this);
}
_s2(MarkdownToHtmlRenderer, "TgMqydxNsibpjO+BTohp/Jjrufo=");
_c3 = MarkdownToHtmlRenderer;
// Helper function to remove empty rows from HTML table
function removeEmptyTableRows(html) {
    // Remove <tr> elements that contain only empty <td> or <th> elements (with any attributes or whitespace)
    // This regex matches rows where all cells are empty (no text content, only whitespace)
    return html.replace(/<tr[^>]*>[\s\n]*(?:<t[dh][^>]*>[\s\n]*<\/t[dh]>[\s\n]*)+<\/tr>/gi, '');
}
// Component to render HTML tables - render exactly as in edit mode
function TableHtmlRenderer(param) {
    let { html, itemId, isDark } = param;
    _s3();
    const [sanitizedHtml, setSanitizedHtml] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(html);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TableHtmlRenderer.useEffect": ()=>{
            const sanitizeTableHtml = {
                "TableHtmlRenderer.useEffect.sanitizeTableHtml": async ()=>{
                    // Don't remove empty rows - this might interfere with merged cells
                    // The empty rows removal was causing issues with colspan/rowspan
                    const cleanedHtml = html;
                    // Create sanitize schema that explicitly preserves colspan and rowspan
                    const sanitizeSchema = {
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"],
                        tagNames: [
                            ...(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === void 0 ? void 0 : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"].tagNames) || [],
                            "table",
                            "thead",
                            "tbody",
                            "tr",
                            "th",
                            "td",
                            "span",
                            "strong",
                            "em",
                            "u",
                            "s",
                            "strike",
                            "code",
                            "mark",
                            "a",
                            "p",
                            "div",
                            "br",
                            "ul",
                            "ol",
                            "li"
                        ],
                        attributes: {
                            // Start with default attributes but override for table cells to ensure colspan/rowspan are preserved
                            ...(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === void 0 ? void 0 : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"].attributes) || {},
                            table: [
                                "className",
                                "style"
                            ],
                            thead: [
                                "className",
                                "style"
                            ],
                            tbody: [
                                "className",
                                "style"
                            ],
                            tr: [
                                "className",
                                "style"
                            ],
                            // Explicitly set th and td attributes - don't merge, replace to ensure colspan/rowspan are included
                            th: [
                                "className",
                                "style",
                                "colspan",
                                "rowspan",
                                "colSpan",
                                "rowSpan",
                                "data-text-align",
                                "data-background-color",
                                "data-border-color"
                            ],
                            td: [
                                "className",
                                "style",
                                "colspan",
                                "rowspan",
                                "colSpan",
                                "rowSpan",
                                "data-text-align",
                                "data-background-color",
                                "data-border-color"
                            ],
                            span: [
                                "className",
                                "style",
                                "data-color"
                            ],
                            strong: [
                                "className",
                                "style"
                            ],
                            em: [
                                "className",
                                "style"
                            ],
                            u: [
                                "className",
                                "style"
                            ],
                            s: [
                                "className",
                                "style"
                            ],
                            strike: [
                                "className",
                                "style"
                            ],
                            code: [
                                "className",
                                "style"
                            ],
                            mark: [
                                "className",
                                "style",
                                "data-color"
                            ],
                            a: [
                                "href",
                                "target",
                                "rel",
                                "className",
                                "style"
                            ],
                            p: [
                                "className",
                                "style"
                            ],
                            div: [
                                "className",
                                "style"
                            ],
                            ul: [
                                "className",
                                "style"
                            ],
                            ol: [
                                "className",
                                "style",
                                "start"
                            ],
                            li: [
                                "className",
                                "style"
                            ],
                            "*": [
                                "className",
                                "style"
                            ]
                        },
                        // Allow all text content inside table cells
                        strip: []
                    };
                    try {
                        // Debug: Log the HTML before sanitization to check for colspan/rowspan
                        if ("TURBOPACK compile-time truthy", 1) {
                            const hasColspan = cleanedHtml.includes('colspan') || cleanedHtml.includes('colSpan');
                            const hasRowspan = cleanedHtml.includes('rowspan') || cleanedHtml.includes('rowSpan');
                            if (hasColspan || hasRowspan) {
                                console.log("[TableHtmlRenderer] HTML contains merged cells:", {
                                    hasColspan,
                                    hasRowspan,
                                    sample: cleanedHtml.substring(0, 500)
                                });
                            }
                        }
                        // Use a very permissive schema that preserves all table attributes
                        // The HTML comes from Tiptap which is trusted, we just need basic XSS protection
                        const permissiveSchema = {
                            tagNames: [
                                "table",
                                "thead",
                                "tbody",
                                "tfoot",
                                "tr",
                                "th",
                                "td",
                                "p",
                                "div",
                                "span",
                                "strong",
                                "em",
                                "u",
                                "s",
                                "strike",
                                "code",
                                "pre",
                                "mark",
                                "ul",
                                "ol",
                                "li",
                                "br",
                                "hr",
                                "h1",
                                "h2",
                                "h3",
                                "h4",
                                "h5",
                                "h6",
                                "a",
                                "img",
                                "blockquote"
                            ],
                            attributes: {
                                table: [
                                    "className",
                                    "style",
                                    "border",
                                    "cellpadding",
                                    "cellspacing"
                                ],
                                thead: [
                                    "className",
                                    "style"
                                ],
                                tbody: [
                                    "className",
                                    "style"
                                ],
                                tfoot: [
                                    "className",
                                    "style"
                                ],
                                tr: [
                                    "className",
                                    "style"
                                ],
                                // Explicitly allow both lowercase and camelCase for colspan/rowspan
                                th: [
                                    "className",
                                    "style",
                                    "colspan",
                                    "rowspan",
                                    "colSpan",
                                    "rowSpan",
                                    "data-text-align",
                                    "data-background-color",
                                    "data-border-color",
                                    "align",
                                    "valign"
                                ],
                                td: [
                                    "className",
                                    "style",
                                    "colspan",
                                    "rowspan",
                                    "colSpan",
                                    "rowSpan",
                                    "data-text-align",
                                    "data-background-color",
                                    "data-border-color",
                                    "align",
                                    "valign"
                                ],
                                p: [
                                    "className",
                                    "style"
                                ],
                                div: [
                                    "className",
                                    "style"
                                ],
                                span: [
                                    "className",
                                    "style",
                                    "data-color"
                                ],
                                strong: [
                                    "className",
                                    "style"
                                ],
                                em: [
                                    "className",
                                    "style"
                                ],
                                u: [
                                    "className",
                                    "style"
                                ],
                                s: [
                                    "className",
                                    "style"
                                ],
                                strike: [
                                    "className",
                                    "style"
                                ],
                                code: [
                                    "className",
                                    "style"
                                ],
                                pre: [
                                    "className",
                                    "style"
                                ],
                                mark: [
                                    "className",
                                    "style",
                                    "data-color"
                                ],
                                ul: [
                                    "className",
                                    "style"
                                ],
                                ol: [
                                    "className",
                                    "style"
                                ],
                                li: [
                                    "className",
                                    "style"
                                ],
                                br: [
                                    "className",
                                    "style"
                                ],
                                hr: [
                                    "className",
                                    "style"
                                ],
                                h1: [
                                    "className",
                                    "style"
                                ],
                                h2: [
                                    "className",
                                    "style"
                                ],
                                h3: [
                                    "className",
                                    "style"
                                ],
                                h4: [
                                    "className",
                                    "style"
                                ],
                                h5: [
                                    "className",
                                    "style"
                                ],
                                h6: [
                                    "className",
                                    "style"
                                ],
                                a: [
                                    "href",
                                    "target",
                                    "rel",
                                    "className",
                                    "style"
                                ],
                                img: [
                                    "src",
                                    "alt",
                                    "title",
                                    "className",
                                    "style",
                                    "width",
                                    "height"
                                ],
                                blockquote: [
                                    "className",
                                    "style"
                                ],
                                "*": [
                                    "className",
                                    "style"
                                ]
                            },
                            strip: []
                        };
                        // Only sanitize for security, don't modify the HTML structure or styles
                        const file = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$unified$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$parse$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            fragment: true
                        }).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$sanitize$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], permissiveSchema).use(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$stringify$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            allowDangerousHtml: true
                        }).process(cleanedHtml);
                        const sanitized = String(file);
                        // Debug: Log the HTML after sanitization to check if colspan/rowspan are preserved
                        if ("TURBOPACK compile-time truthy", 1) {
                            const hasColspanAfter = sanitized.includes('colspan') || sanitized.includes('colSpan');
                            const hasRowspanAfter = sanitized.includes('rowspan') || sanitized.includes('rowSpan');
                            if ((cleanedHtml.includes('colspan') || cleanedHtml.includes('colSpan')) && !hasColspanAfter) {
                            // Colspan was removed during sanitization
                            }
                            if ((cleanedHtml.includes('rowspan') || cleanedHtml.includes('rowSpan')) && !hasRowspanAfter) {
                                console.warn("[TableHtmlRenderer] rowspan was removed during sanitization!");
                            }
                        }
                        setSanitizedHtml(sanitized);
                    } catch (error) {
                        console.error("Error sanitizing table HTML:", error);
                        // If sanitization fails, use original HTML (it's from Tiptap which is trusted)
                        setSanitizedHtml(cleanedHtml);
                    }
                }
            }["TableHtmlRenderer.useEffect.sanitizeTableHtml"];
            sanitizeTableHtml();
        }
    }["TableHtmlRenderer.useEffect"], [
        html
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overflow-x-auto my-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: "\n          /* TextStyle helpers (font family / size) - keep renderer output consistent with the editor */\n          .table-view-".concat(itemId, " .tiptap-ff-arial { font-family: Arial, sans-serif; }\n          .table-view-").concat(itemId, ' .tiptap-ff-times-new-roman { font-family: "Times New Roman", Times, serif; }\n          .table-view-').concat(itemId, ' .tiptap-ff-courier-new { font-family: "Courier New", Courier, monospace; }\n          .table-view-').concat(itemId, " .tiptap-ff-georgia { font-family: Georgia, serif; }\n          .table-view-").concat(itemId, " .tiptap-ff-verdana { font-family: Verdana, Geneva, sans-serif; }\n          .table-view-").concat(itemId, " .tiptap-ff-helvetica { font-family: Helvetica, Arial, sans-serif; }\n          .table-view-").concat(itemId, ' .tiptap-ff-comic-sans-ms { font-family: "Comic Sans MS", "Comic Sans", cursive; }\n          .table-view-').concat(itemId, ' .tiptap-ff-trebuchet-ms { font-family: "Trebuchet MS", Helvetica, sans-serif; }\n\n          .table-view-').concat(itemId, " .tiptap-fs-8 { font-size: 8px; }\n          .table-view-").concat(itemId, " .tiptap-fs-9 { font-size: 9px; }\n          .table-view-").concat(itemId, " .tiptap-fs-10 { font-size: 10px; }\n          .table-view-").concat(itemId, " .tiptap-fs-11 { font-size: 11px; }\n          .table-view-").concat(itemId, " .tiptap-fs-12 { font-size: 12px; }\n          .table-view-").concat(itemId, " .tiptap-fs-14 { font-size: 14px; }\n          .table-view-").concat(itemId, " .tiptap-fs-16 { font-size: 16px; }\n          .table-view-").concat(itemId, " .tiptap-fs-18 { font-size: 18px; }\n          .table-view-").concat(itemId, " .tiptap-fs-20 { font-size: 20px; }\n          .table-view-").concat(itemId, " .tiptap-fs-24 { font-size: 24px; }\n          .table-view-").concat(itemId, " .tiptap-fs-28 { font-size: 28px; }\n          .table-view-").concat(itemId, " .tiptap-fs-32 { font-size: 32px; }\n          .table-view-").concat(itemId, " .tiptap-fs-36 { font-size: 36px; }\n          .table-view-").concat(itemId, " .tiptap-fs-48 { font-size: 48px; }\n          .table-view-").concat(itemId, " .tiptap-fs-72 { font-size: 72px; }\n\n          /* Use the same styles as edit mode (ProseMirror) */\n          .table-view-").concat(itemId, " table {\n            table-layout: fixed;\n            width: 100%;\n            border-collapse: collapse !important;\n            border-spacing: 0 !important;\n            border: 3px solid #6b7280 !important;\n            margin: 16px 0;\n            background-color: #ffffff !important;\n            display: table !important;\n          }\n          .dark .table-view-").concat(itemId, " table {\n            border-color: #9ca3af !important;\n            background-color: #1f2937 !important;\n          }\n          .table-view-").concat(itemId, " table tr {\n            border: 2px solid #6b7280 !important;\n          }\n          .dark .table-view-").concat(itemId, " table tr {\n            border-color: #9ca3af !important;\n          }\n          .table-view-").concat(itemId, " table th,\n          .table-view-").concat(itemId, " table td {\n            border: 2px solid #6b7280 !important;\n            border-top: 2px solid #6b7280 !important;\n            border-left: 2px solid #6b7280 !important;\n            border-right: 2px solid #6b7280 !important;\n            border-bottom: 2px solid #6b7280 !important;\n            padding: 8px 12px !important;\n            vertical-align: top;\n            min-width: 100px !important;\n            min-height: 40px !important;\n            position: relative;\n            background-color: #ffffff !important;\n            color: inherit !important;\n            font-family: inherit !important;\n            display: table-cell !important;\n          }\n          .dark .table-view-").concat(itemId, " table th,\n          .dark .table-view-").concat(itemId, " table td {\n            border-color: #9ca3af !important;\n            background-color: #1f2937 !important;\n            color: inherit !important;\n            font-family: inherit !important;\n          }\n          .table-view-").concat(itemId, " table th {\n            border-bottom: 3px solid #6b7280 !important;\n            background-color: #f3f4f6 !important;\n            font-weight: 600;\n            color: inherit !important;\n          }\n          .dark .table-view-").concat(itemId, " table th {\n            border-color: #9ca3af !important;\n            border-bottom: 3px solid #9ca3af !important;\n            background-color: #374151 !important;\n            color: inherit !important;\n          }\n          .table-view-").concat(itemId, " table th p,\n          .table-view-").concat(itemId, " table td p {\n            margin: 0;\n            min-height: 1.5em;\n          }\n          /* Lists inside table cells — match edit mode (Tailwind resets list-style otherwise) */\n          .table-view-").concat(itemId, " table th ul,\n          .table-view-").concat(itemId, " table td ul {\n            list-style-type: disc !important;\n            list-style-position: outside !important;\n            margin: 0.25rem 0 !important;\n            padding-left: 1.25rem !important;\n          }\n          .table-view-").concat(itemId, " table th ol,\n          .table-view-").concat(itemId, " table td ol {\n            list-style-type: decimal !important;\n            list-style-position: outside !important;\n            margin: 0.25rem 0 !important;\n            padding-left: 1.25rem !important;\n          }\n          .table-view-").concat(itemId, " table th li,\n          .table-view-").concat(itemId, " table td li {\n            display: list-item !important;\n            list-style-position: outside !important;\n            margin: 0.2rem 0 !important;\n          }\n          .table-view-").concat(itemId, " table th ul ul,\n          .table-view-").concat(itemId, " table td ul ul {\n            list-style-type: circle !important;\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n          }\n          .table-view-").concat(itemId, " table th ol ol,\n          .table-view-").concat(itemId, " table td ol ol {\n            list-style-type: lower-alpha !important;\n            margin-top: 0 !important;\n            margin-bottom: 0 !important;\n          }\n          .table-view-").concat(itemId, " table th strong,\n          .table-view-").concat(itemId, " table td strong {\n            font-weight: 600 !important;\n          }\n          .table-view-").concat(itemId, " table th em,\n          .table-view-").concat(itemId, " table td em {\n            font-style: italic !important;\n          }\n          .table-view-").concat(itemId, " table th u,\n          .table-view-").concat(itemId, " table td u {\n            text-decoration: underline !important;\n          }\n          /* Handle merged cells - same as edit mode */\n          .table-view-").concat(itemId, " table th[colspan] + th,\n          .table-view-").concat(itemId, " table td[colspan] + td,\n          .table-view-").concat(itemId, " table th[colspan] + td,\n          .table-view-").concat(itemId, " table td[colspan] + th {\n            border-left: none !important;\n          }\n          .table-view-").concat(itemId, " table th[colspan],\n          .table-view-").concat(itemId, " table td[colspan] {\n            border-right: 2px solid #6b7280 !important;\n          }\n          .dark .table-view-").concat(itemId, " table th[colspan],\n          .dark .table-view-").concat(itemId, " table td[colspan] {\n            border-right-color: #9ca3af !important;\n          }\n          .table-view-").concat(itemId, " table th[rowspan],\n          .table-view-").concat(itemId, " table td[rowspan] {\n            border-bottom: 2px solid #6b7280 !important;\n          }\n          .dark .table-view-").concat(itemId, " table th[rowspan],\n          .dark .table-view-").concat(itemId, " table td[rowspan] {\n            border-bottom-color: #9ca3af !important;\n          }\n          /* Preserve text colors and highlights from inline styles */\n          .table-view-").concat(itemId, ' span[style*="color"],\n          .table-view-').concat(itemId, ' p[style*="color"],\n          .table-view-').concat(itemId, ' div[style*="color"],\n          .table-view-').concat(itemId, ' td[style*="color"],\n          .table-view-').concat(itemId, ' th[style*="color"],\n          .table-view-').concat(itemId, ' mark[style*="color"] {\n            /* Inline styles have higher specificity - colors are preserved */\n          }\n          .table-view-').concat(itemId, ' mark:not([style*="background-color"]) {\n            /* Default highlight color only if no inline style */\n            background-color: #FFFF00;\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n          .table-view-').concat(itemId, ' mark[style*="background-color"] {\n            /* Preserve custom highlight colors from inline styles */\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n          .table-view-').concat(itemId, ' span[style*="background-color"] {\n            /* Preserve highlight colors on spans */\n            padding: 2px 4px;\n            border-radius: 2px;\n            color: inherit;\n          }\n        ')
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1250,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "table-view-".concat(itemId),
                dangerouslySetInnerHTML: {
                    __html: sanitizedHtml
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1438,
                columnNumber: 7
            }, this)
        ]
    }, itemId, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 1249,
        columnNumber: 5
    }, this);
}
_s3(TableHtmlRenderer, "7XdRCsiRVWLr6kGwtNYzbzfwBq4=");
_c4 = TableHtmlRenderer;
function renderTable(item) {
    let isDark = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    var _item_data, _item_data1, _item_data2, _item_data3, _item_data4, _item_data5;
    // Sanitize configuration for tables
    const sanitizeSchema = {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"],
        tagNames: [
            ...(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === void 0 ? void 0 : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"].tagNames) || [],
            "table",
            "thead",
            "tbody",
            "tr",
            "th",
            "td",
            "img",
            "figure",
            "figcaption"
        ],
        attributes: {
            ...(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"] === void 0 ? void 0 : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$hast$2d$util$2d$sanitize$2f$lib$2f$schema$2e$js__$5b$client$5d$__$28$ecmascript$29$__["defaultSchema"].attributes) || {},
            table: [
                "className",
                "style"
            ],
            thead: [
                "className",
                "style"
            ],
            tbody: [
                "className",
                "style"
            ],
            tr: [
                "className",
                "style"
            ],
            th: [
                "className",
                "style",
                "colspan",
                "rowspan"
            ],
            td: [
                "className",
                "style",
                "colspan",
                "rowspan"
            ],
            img: [
                "src",
                "alt",
                "title",
                "className",
                "style",
                "width",
                "height"
            ],
            "*": [
                "className",
                "style"
            ]
        }
    };
    // If HTML is available (from AdvancedTableEditor), render it directly with sanitization
    // Check both html and tableHtml (AdvancedTableEditor stores as tableHtml)
    const tableHtml = ((_item_data = item.data) === null || _item_data === void 0 ? void 0 : _item_data.html) || ((_item_data1 = item.data) === null || _item_data1 === void 0 ? void 0 : _item_data1.tableHtml);
    if (tableHtml) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TableHtmlRenderer, {
            html: tableHtml,
            itemId: item.id,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1479,
            columnNumber: 12
        }, this);
    }
    if ((_item_data2 = item.data) === null || _item_data2 === void 0 ? void 0 : _item_data2.markdown) {
        // Convert markdown to HTML temporarily to clean empty rows, then render
        // For markdown, we'll rely on the tr component filter instead
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overflow-x-auto my-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                    dangerouslySetInnerHTML: {
                        __html: "\n            .markdown-table-".concat(item.id, " table,\n            .markdown-table-").concat(item.id, " table * {\n              box-sizing: border-box !important;\n            }\n            .markdown-table-").concat(item.id, " table {\n              border: 3px solid #6b7280 !important;\n              border-collapse: collapse !important;\n              border-spacing: 0 !important;\n              width: 100% !important;\n              min-width: 100% !important;\n              display: table !important;\n              margin: 16px 0 !important;\n              background-color: #ffffff !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table {\n              border-color: #9ca3af !important;\n              background-color: #1f2937 !important;\n            }\n            .markdown-table-").concat(item.id, " table tr,\n            .markdown-table-").concat(item.id, " table thead tr,\n            .markdown-table-").concat(item.id, " table tbody tr {\n              border: 2px solid #6b7280 !important;\n              border-top: 2px solid #6b7280 !important;\n              border-bottom: 2px solid #6b7280 !important;\n              display: table-row !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table tr,\n            .dark .markdown-table-").concat(item.id, " table thead tr,\n            .dark .markdown-table-").concat(item.id, " table tbody tr {\n              border-color: #9ca3af !important;\n            }\n            .markdown-table-").concat(item.id, " table thead tr {\n              border-bottom: 3px solid #6b7280 !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table thead tr {\n              border-bottom-color: #9ca3af !important;\n            }\n            .markdown-table-").concat(item.id, " table tbody tr {\n              border-bottom: 2px solid #6b7280 !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table tbody tr {\n              border-bottom-color: #9ca3af !important;\n            }\n            .markdown-table-").concat(item.id, " table th,\n            .markdown-table-").concat(item.id, " table td {\n              border: 2px solid #6b7280 !important;\n              border-top: 2px solid #6b7280 !important;\n              border-left: 2px solid #6b7280 !important;\n              border-right: 2px solid #6b7280 !important;\n              border-bottom: 2px solid #6b7280 !important;\n              padding: 8px 12px !important;\n              display: table-cell !important;\n              vertical-align: top !important;\n              background-color: #ffffff !important;\n              color: inherit !important;\n              font-family: inherit !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table th,\n            .dark .markdown-table-").concat(item.id, " table td {\n              border-color: #9ca3af !important;\n              background-color: #1f2937 !important;\n              color: inherit !important;\n              font-family: inherit !important;\n            }\n            .markdown-table-").concat(item.id, " table th {\n              border-bottom: 3px solid #6b7280 !important;\n              background-color: #f3f4f6 !important;\n              font-weight: 600 !important;\n              color: inherit !important;\n            }\n            .dark .markdown-table-").concat(item.id, " table th {\n              border-color: #9ca3af !important;\n              border-bottom: 3px solid #9ca3af !important;\n              background-color: #374151 !important;\n              color: inherit !important;\n            }\n          ")
                    }
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 1487,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "markdown-table-".concat(item.id),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                        remarkPlugins: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                        ],
                        rehypePlugins: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$raw$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"],
                            [
                                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$rehype$2d$sanitize$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"],
                                sanitizeSchema
                            ]
                        ],
                        components: {
                            table: (param)=>{
                                let { node, ...props } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "explanation-table min-w-full border-collapse",
                                    style: {
                                        borderCollapse: "collapse",
                                        borderSpacing: "0",
                                        display: "table"
                                    },
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1573,
                                    columnNumber: 15
                                }, void 0);
                            },
                            th: (param)=>{
                                let { node, ...props } = param;
                                var _node_properties_colspan, _node_properties, _node_properties1, _props_children_props, _props_children;
                                // ReactMarkdown with rehypeRaw passes HTML attributes as props
                                // Check multiple possible locations for colspan
                                const colspan = props.colspan || props.colSpan || (node === null || node === void 0 ? void 0 : (_node_properties = node.properties) === null || _node_properties === void 0 ? void 0 : (_node_properties_colspan = _node_properties.colspan) === null || _node_properties_colspan === void 0 ? void 0 : _node_properties_colspan[0]) || (typeof (node === null || node === void 0 ? void 0 : (_node_properties1 = node.properties) === null || _node_properties1 === void 0 ? void 0 : _node_properties1.colspan) === 'number' ? node.properties.colspan : null) || typeof props.children === 'object' && ((_props_children = props.children) === null || _props_children === void 0 ? void 0 : (_props_children_props = _props_children.props) === null || _props_children_props === void 0 ? void 0 : _props_children_props.colspan) || 1;
                                const isTitleRow = colspan > 1 && colspan !== 1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: "p-3 text-sm font-bold text-foreground dark:text-gray-100 text-left",
                                    style: {
                                        backgroundColor: isDark ? "#374151" : "#f3f4f6",
                                        padding: "8px 12px",
                                        textAlign: isTitleRow ? "center" : "left",
                                        fontSize: isTitleRow ? "1.1em" : undefined,
                                        display: "table-cell",
                                        color: "inherit"
                                    },
                                    colSpan: colspan,
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1593,
                                    columnNumber: 17
                                }, void 0);
                            },
                            td: (param)=>{
                                let { node, ...props } = param;
                                var _node_properties_colspan, _node_properties, _node_properties1, _props_children_props, _props_children;
                                const colspan = props.colspan || props.colSpan || (node === null || node === void 0 ? void 0 : (_node_properties = node.properties) === null || _node_properties === void 0 ? void 0 : (_node_properties_colspan = _node_properties.colspan) === null || _node_properties_colspan === void 0 ? void 0 : _node_properties_colspan[0]) || (typeof (node === null || node === void 0 ? void 0 : (_node_properties1 = node.properties) === null || _node_properties1 === void 0 ? void 0 : _node_properties1.colspan) === 'number' ? node.properties.colspan : null) || typeof props.children === 'object' && ((_props_children = props.children) === null || _props_children === void 0 ? void 0 : (_props_children_props = _props_children.props) === null || _props_children_props === void 0 ? void 0 : _props_children_props.colspan) || 1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "p-3 text-sm bg-card dark:bg-gray-800 text-foreground/90 dark:text-gray-200 [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline [&_a:hover]:text-blue-800 [&_a:hover]:dark:text-blue-300",
                                    style: {
                                        backgroundColor: isDark ? "#1f2937" : "#ffffff",
                                        padding: "8px 12px",
                                        display: "table-cell",
                                        color: "inherit"
                                    },
                                    colSpan: colspan,
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1615,
                                    columnNumber: 17
                                }, void 0);
                            },
                            tr: (param)=>{
                                let { node, children, ...props } = param;
                                // Check if the row is empty (all cells are empty or only whitespace)
                                const isEmpty = Array.isArray(children) && children.every((cell)=>{
                                    if (!cell || !cell.props) return true;
                                    const cellContent = cell.props.children;
                                    if (typeof cellContent === 'string') {
                                        return cellContent.trim() === '';
                                    }
                                    if (Array.isArray(cellContent)) {
                                        return cellContent.every((c)=>{
                                            if (typeof c === 'string') return c.trim() === '';
                                            if (c && c.props && c.props.children) {
                                                const text = typeof c.props.children === 'string' ? c.props.children : Array.isArray(c.props.children) ? c.props.children.join('') : '';
                                                return text.trim() === '';
                                            }
                                            return true;
                                        });
                                    }
                                    return false;
                                });
                                // Don't render empty rows
                                if (isEmpty) {
                                    return null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "hover:bg-muted/30 dark:hover:bg-gray-700/30 transition-colors",
                                    style: {
                                        display: "table-row"
                                    },
                                    ...props,
                                    children: children
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1659,
                                    columnNumber: 17
                                }, void 0);
                            },
                            thead: (param)=>{
                                let { node, ...props } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    style: {
                                        display: "table-header-group"
                                    },
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1671,
                                    columnNumber: 15
                                }, void 0);
                            },
                            tbody: (param)=>{
                                let { node, ...props } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    style: {
                                        display: "table-row-group"
                                    },
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1674,
                                    columnNumber: 15
                                }, void 0);
                            }
                        },
                        children: item.data.html || ""
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 1568,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 1567,
                    columnNumber: 9
                }, this)
            ]
        }, item.id, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1486,
            columnNumber: 7
        }, this);
    }
    // Fallback to legacy format
    let rows = 0;
    let cols = 0;
    let tableData = [];
    let cells = {};
    if (Array.isArray((_item_data3 = item.data) === null || _item_data3 === void 0 ? void 0 : _item_data3.rows)) {
        // Format from markdown parser: rows is an array of arrays
        tableData = item.data.rows;
        rows = tableData.length;
        cols = tableData.length > 0 ? tableData[0].length : 0;
    } else if (typeof ((_item_data4 = item.data) === null || _item_data4 === void 0 ? void 0 : _item_data4.rows) === "number" && typeof ((_item_data5 = item.data) === null || _item_data5 === void 0 ? void 0 : _item_data5.cols) === "number") {
        // Format from rich content editor: rows and cols are numbers with cells object
        rows = item.data.rows || 0;
        cols = item.data.cols || 0;
        cells = item.data.cells || {};
        // Debug: Log table data structure
        if ("TURBOPACK compile-time truthy", 1) {
            if (Object.keys(cells).length === 0) {
                console.warn("[TableRenderer] Empty cells object for table:", {
                    rows,
                    cols,
                    data: item.data,
                    itemId: item.id
                });
            } else {
            // Table data structure
            }
        }
    } else {
        // Invalid table data
        console.warn("[TableRenderer] Invalid table data structure:", item.data);
        return null;
    }
    if (rows === 0 || cols === 0) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overflow-x-auto my-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "explanation-table min-w-full border-collapse border-[3px] border-[#6b7280] dark:border-[#9ca3af] bg-white dark:bg-[#1f2937]",
            style: {
                borderCollapse: "collapse",
                borderSpacing: "0",
                display: "table"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        style: {
                            display: "table-row"
                        },
                        children: Array.from({
                            length: cols
                        }).map((_, colIdx)=>{
                            const cellKey = "0-".concat(colIdx);
                            let cellContent = "";
                            if (tableData.length > 0 && Array.isArray(tableData[0])) {
                                cellContent = tableData[0][colIdx] || "Header ".concat(colIdx + 1);
                            } else {
                                // Use cells object directly
                                cellContent = cells[cellKey] || "Header ".concat(colIdx + 1);
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "p-3 text-sm font-bold text-foreground dark:text-gray-100 text-left border-2 dark:border-[#9ca3af] border-[#6b7280] border-b-[3px]",
                                style: {
                                    backgroundColor: isDark ? "#374151" : "#f3f4f6",
                                    padding: "8px 12px",
                                    display: "table-cell",
                                    color: isDark ? "#f9fafb" : "#111827"
                                },
                                children: cellContent
                            }, "header-".concat(colIdx), false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                lineNumber: 1749,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 1736,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 1735,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: Array.from({
                        length: rows - 1
                    }).map((_, rowIdx)=>{
                        const actualRowIdx = rowIdx + 1 // Skip header row
                        ;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            className: "hover:bg-muted/30 dark:hover:bg-gray-700/30 transition-colors border-2 dark:border-[#9ca3af] border-[#6b7280]",
                            style: {
                                display: "table-row"
                            },
                            children: Array.from({
                                length: cols
                            }).map((_, colIdx)=>{
                                let cellContent = "";
                                if (tableData.length > actualRowIdx && Array.isArray(tableData[actualRowIdx])) {
                                    cellContent = tableData[actualRowIdx][colIdx] || "Cell ".concat(actualRowIdx + 1, "-").concat(colIdx + 1);
                                } else {
                                    const cellKey = "".concat(actualRowIdx, "-").concat(colIdx);
                                    // Use cells object directly
                                    cellContent = cells[cellKey] || "Cell ".concat(actualRowIdx + 1, "-").concat(colIdx + 1);
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "p-3 text-sm bg-white dark:bg-[#1f2937] text-foreground/90 dark:text-gray-200 transition-colors border-2 dark:border-[#9ca3af] border-[#6b7280]",
                                    style: {
                                        padding: "8px 12px",
                                        display: "table-cell",
                                        color: isDark ? "#f3f4f6" : "#111827"
                                    },
                                    children: cellContent
                                }, "".concat(actualRowIdx, "-").concat(colIdx), false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1788,
                                    columnNumber: 19
                                }, this);
                            })
                        }, rowIdx, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                            lineNumber: 1769,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 1765,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1727,
            columnNumber: 7
        }, this)
    }, item.id, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 1726,
        columnNumber: 5
    }, this);
}
function renderPerAnswerExplanations(item, perAnswerExplanations, options, selectedAnswer) {
    const hasPerAnswerExplanations = options.length > 0 && Object.values(perAnswerExplanations).some((e)=>{
        if (Array.isArray(e)) {
            return e.length > 0;
        }
        return !!(e === null || e === void 0 ? void 0 : e.trim());
    });
    if (!hasPerAnswerExplanations) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border border-border/40 dark:border-gray-700 rounded-lg p-1 bg-muted/20 dark:bg-gray-800/30",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-muted-foreground dark:text-gray-400 italic text-center",
                children: "Per-answer explanations will appear here. Configure them in the Per-Answer Explanations section."
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1826,
                columnNumber: 9
            }, this)
        }, item.id, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 1825,
            columnNumber: 7
        }, this);
    }
    // Sort options: correct choice first, then incorrect ones in original order
    const correctOption = options.find((opt)=>opt.correct);
    const incorrectOptions = options.filter((opt)=>!opt.correct);
    const sortedOptions = correctOption ? [
        correctOption,
        ...incorrectOptions
    ] : options;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-t border-border/40 dark:border-gray-700/50 pt-1 mt-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-sm font-bold text-center text-foreground dark:text-gray-100 mb-1 uppercase tracking-wide",
                children: "Answer Breakdown"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1842,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-0.5",
                children: sortedOptions.map((option)=>{
                    const isCorrect = option.correct;
                    const isSelected = selectedAnswer === option.label;
                    const explanation = perAnswerExplanations[option.label];
                    const isContentBlocks = Array.isArray(explanation);
                    const hasContent = isContentBlocks ? explanation.length > 0 && explanation.some((block)=>{
                        var _block_data, _block_data1;
                        // Check if block has actual content
                        if (!block || !block.data) return false;
                        const html = ((_block_data = block.data) === null || _block_data === void 0 ? void 0 : _block_data.html) || "";
                        const markdown = ((_block_data1 = block.data) === null || _block_data1 === void 0 ? void 0 : _block_data1.markdown) || "";
                        const trimmedHtml = html.trim();
                        const isEmptyHtml = !trimmedHtml || trimmedHtml === "<p></p>" || trimmedHtml === "<p><br></p>" || trimmedHtml === "<p> </p>" || trimmedHtml === "<p><br/></p>" || trimmedHtml === "<div></div>" || trimmedHtml === "<div><br></div>";
                        return !isEmptyHtml || markdown && markdown.trim();
                    }) : !!(explanation === null || explanation === void 0 ? void 0 : explanation.trim());
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-b border-border/40 dark:border-gray-700/50 pb-0.5 last:border-b-0 last:pb-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-0.5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 flex-wrap",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-foreground dark:text-gray-100",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-bold",
                                                    children: [
                                                        "Option ",
                                                        option.label,
                                                        ":"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1876,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-foreground/70 dark:text-gray-300",
                                                    children: option.text
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1877,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold ".concat(isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"),
                                                    children: [
                                                        "(",
                                                        isCorrect ? "Correct" : "Incorrect",
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1879,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                            lineNumber: 1875,
                                            columnNumber: 19
                                        }, this),
                                        isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-semibold px-1.5 py-0.5 rounded bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary border border-primary/20 dark:border-primary/30",
                                            children: "You selected"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                            lineNumber: 1886,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 1874,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                lineNumber: 1873,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-0.5",
                                children: hasContent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: isContentBlocks ? // For blocks: prefer HTML rendering whenever any block has usable HTML,
                                    // so bullets, lists, fonts and formatting match main explanation content.
                                    (()=>{
                                        const emptyHtmlPatterns = [
                                            "",
                                            "<p></p>",
                                            "<p><br></p>",
                                            "<p> </p>",
                                            "<p><br/></p>",
                                            "<div></div>",
                                            "<div><br></div>",
                                            "<div><br/></div>"
                                        ];
                                        const hasUsableHtml = (html)=>html && typeof html === "string" && html.trim() && !emptyHtmlPatterns.includes(html.trim().replace(/\s+/g, " "));
                                        const blocksWithHtml = explanation.map((block)=>{
                                            var _block_data;
                                            return (block === null || block === void 0 ? void 0 : (_block_data = block.data) === null || _block_data === void 0 ? void 0 : _block_data.html) || "";
                                        }).filter(hasUsableHtml);
                                        const hasAnyHtml = blocksWithHtml.length > 0;
                                        if (hasAnyHtml) {
                                            // Combine all block HTML and render with HtmlRenderer so formatting (bullets, lists, fonts) is preserved
                                            const combinedHtml = explanation.map((block)=>{
                                                var _block_data;
                                                return (block === null || block === void 0 ? void 0 : (_block_data = block.data) === null || _block_data === void 0 ? void 0 : _block_data.html) || "";
                                            }).filter((html)=>html && html.trim()).join("");
                                            if (combinedHtml) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-foreground/90 per-answer-explanation-content",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                                                            dangerouslySetInnerHTML: {
                                                                __html: "\n                                    .per-answer-explanation-content ul {\n                                      list-style-type: disc !important;\n                                      list-style-position: outside !important;\n                                      padding-left: 1.5rem !important;\n                                      margin: 0.25rem 0 0.5rem 0 !important;\n                                    }\n                                    .per-answer-explanation-content ol {\n                                      list-style-type: decimal !important;\n                                      list-style-position: outside !important;\n                                      padding-left: 1.5rem !important;\n                                      margin: 0.25rem 0 0.5rem 0 !important;\n                                    }\n                                    .per-answer-explanation-content li {\n                                      display: list-item !important;\n                                      list-style-position: outside !important;\n                                      margin: 0.125rem 0 !important;\n                                    }\n                                    .per-answer-explanation-content p { margin: 0.25rem 0 !important; }\n                                    .per-answer-explanation-content strong { font-weight: 600 !important; }\n                                    .per-answer-explanation-content em { font-style: italic !important; }\n                                  "
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 1924,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HtmlRenderer, {
                                                            html: combinedHtml,
                                                            itemId: "per-answer-".concat(option.label)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 1948,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1923,
                                                    columnNumber: 31
                                                }, this);
                                            }
                                        }
                                        // Fallback: normalize block types (TEXT -> text, etc.) and use RichContentRenderer
                                        const normalizedBlocks = explanation.map((block)=>{
                                            const t = ((block === null || block === void 0 ? void 0 : block.type) || "text").toString().toLowerCase();
                                            var _block_id;
                                            return {
                                                ...block,
                                                type: t === "image" ? "images" : t,
                                                id: (_block_id = block === null || block === void 0 ? void 0 : block.id) !== null && _block_id !== void 0 ? _block_id : "block-".concat(option.label, "-").concat(Math.random())
                                            };
                                        });
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-foreground/90 per-answer-explanation-content",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: "\n                                .per-answer-explanation-content ul {\n                                  list-style-type: disc !important;\n                                  list-style-position: outside !important;\n                                  padding-left: 1.5rem !important;\n                                  margin-left: 0 !important;\n                                  margin-top: 0.25rem !important;\n                                  margin-bottom: 0.5rem !important;\n                                }\n                                .per-answer-explanation-content ol {\n                                  list-style-type: decimal !important;\n                                  list-style-position: outside !important;\n                                  padding-left: 1.5rem !important;\n                                  margin-left: 0 !important;\n                                  margin-top: 0.25rem !important;\n                                  margin-bottom: 0.5rem !important;\n                                }\n                                .per-answer-explanation-content li {\n                                  display: list-item !important;\n                                  list-style-position: outside !important;\n                                  margin-left: 0 !important;\n                                  padding-left: 0 !important;\n                                  margin-top: 0.125rem !important;\n                                  margin-bottom: 0.125rem !important;\n                                }\n                                .per-answer-explanation-content li > p,\n                                .per-answer-explanation-content li > div {\n                                  display: inline !important;\n                                  margin: 0 !important;\n                                  padding: 0 !important;\n                                }\n                              "
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1965,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RichContentRenderer, {
                                                    content: normalizedBlocks
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                    lineNumber: 1999,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                            lineNumber: 1964,
                                            columnNumber: 27
                                        }, this);
                                    })() : // If explanation is a string with HTML (lists, bullets, formatting), use HtmlRenderer
                                    typeof explanation === "string" && explanation.trim() && explanation.includes("<") && explanation.includes(">") && (explanation.includes("<ul") || explanation.includes("<ol") || explanation.includes("<p>") || explanation.includes("<span") || explanation.includes("<mark") || explanation.includes("style=") || explanation.includes("<strong") || explanation.includes("<em")) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-foreground/90 per-answer-explanation-content",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                                                dangerouslySetInnerHTML: {
                                                    __html: "\n                              .per-answer-explanation-content ul {\n                                list-style-type: disc !important;\n                                list-style-position: outside !important;\n                                padding-left: 1.5rem !important;\n                                margin: 0.25rem 0 0.5rem 0 !important;\n                              }\n                              .per-answer-explanation-content ol {\n                                list-style-type: decimal !important;\n                                list-style-position: outside !important;\n                                padding-left: 1.5rem !important;\n                                margin: 0.25rem 0 0.5rem 0 !important;\n                              }\n                              .per-answer-explanation-content li { display: list-item !important; margin: 0.125rem 0 !important; }\n                              .per-answer-explanation-content p { margin: 0.25rem 0 !important; }\n                              .per-answer-explanation-content strong { font-weight: 600 !important; }\n                              .per-answer-explanation-content em { font-style: italic !important; }\n                            "
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                lineNumber: 2012,
                                                columnNumber: 27
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HtmlRenderer, {
                                                html: explanation,
                                                itemId: "per-answer-".concat(option.label)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                lineNumber: 2032,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                        lineNumber: 2011,
                                        columnNumber: 25
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "prose prose-sm dark:prose-invert max-w-none text-foreground/90 [&_h1]:font-bold [&_h1]:text-center [&_h2]:font-bold [&_h2]:text-center [&_h3]:font-bold [&_h3]:text-center [&_h4]:font-bold [&_h4]:text-center [&_h5]:font-bold [&_h5]:text-center [&_h6]:font-bold [&_h6]:text-center",
                                        style: {
                                            // Override prose list styles to ensure bullets/numbers are visible
                                            '--tw-prose-bullets': 'disc',
                                            '--tw-prose-counters': 'decimal'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                                                dangerouslySetInnerHTML: {
                                                    __html: "\n                              /* Ensure lists in per-answer explanations show bullets/numbers */\n                              .prose ul {\n                                list-style-type: disc !important;\n                                list-style-position: outside !important;\n                                padding-left: 1.5rem !important;\n                                margin-left: 0 !important;\n                              }\n                              .prose ol {\n                                list-style-type: decimal !important;\n                                list-style-position: outside !important;\n                                padding-left: 1.5rem !important;\n                                margin-left: 0 !important;\n                              }\n                              .prose li {\n                                display: list-item !important;\n                                list-style-position: outside !important;\n                                margin-left: 0 !important;\n                                padding-left: 0 !important;\n                              }\n                            "
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                lineNumber: 2040,
                                                columnNumber: 27
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                remarkPlugins: [
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                ],
                                                components: {
                                                    p: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-foreground/90 leading-relaxed mb-3 whitespace-pre-wrap",
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2067,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    strong: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            className: "font-semibold text-foreground",
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2070,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    em: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                            className: "italic text-foreground/90",
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2073,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    a: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            className: "text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors inline-flex items-center gap-1",
                                                            target: "_blank",
                                                            rel: "noopener noreferrer",
                                                            ...props,
                                                            children: [
                                                                props.children,
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                    className: "w-3 h-3 flex-shrink-0 text-blue-600 dark:text-blue-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                                    lineNumber: 2083,
                                                                    columnNumber: 35
                                                                }, void 0)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2076,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    ul: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "list-disc list-outside space-y-1 mb-4 text-foreground/90 ml-6 pl-0",
                                                            style: {
                                                                listStyleType: "disc",
                                                                listStylePosition: "outside",
                                                                paddingLeft: "1.5rem"
                                                            },
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2087,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    ol: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                            className: "list-decimal list-outside space-y-1 mb-4 text-foreground/90 ml-6 pl-0",
                                                            style: {
                                                                listStyleType: "decimal",
                                                                listStylePosition: "outside",
                                                                paddingLeft: "1.5rem"
                                                            },
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2090,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    },
                                                    li: (param)=>{
                                                        let { node, ...props } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "text-foreground/90",
                                                            style: {
                                                                display: "list-item",
                                                                listStylePosition: "outside",
                                                                paddingLeft: "0"
                                                            },
                                                            ...props
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                            lineNumber: 2093,
                                                            columnNumber: 33
                                                        }, void 0);
                                                    }
                                                },
                                                children: explanation
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                                lineNumber: 2063,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                        lineNumber: 2035,
                                        columnNumber: 25
                                    }, this)
                                }, void 0, false) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-muted-foreground italic py-2",
                                    children: "No explanation for this choice"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                    lineNumber: 2104,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                                lineNumber: 1894,
                                columnNumber: 15
                            }, this)
                        ]
                    }, option.label, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 1868,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                lineNumber: 1843,
                columnNumber: 7
            }, this)
        ]
    }, item.id, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 1841,
        columnNumber: 5
    }, this);
}
function RenderImages(param) {
    let { item } = param;
    var _item_data;
    _s4();
    const openPreviewImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(PreviewImageContext);
    const { count } = item.data;
    let images = [];
    // Handle different image data formats
    if (Array.isArray((_item_data = item.data) === null || _item_data === void 0 ? void 0 : _item_data.images)) {
        images = item.data.images.map((img)=>{
            // If it's an object with url property, extract the URL
            if (typeof img === "object" && img !== null && img.url) {
                return img.url;
            }
            // If it's already a string, use it directly
            if (typeof img === "string") {
                return img;
            }
            return "";
        }).filter((url)=>url && url.trim());
    }
    const imageCount = Math.max(count || images.length, images.length);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-4 auto-cols-fr justify-center",
            style: {
                gridTemplateColumns: "repeat(".concat(Math.min(imageCount, 3), ", minmax(0, 450px))")
            },
            children: Array.from({
                length: imageCount
            }).map((_, idx)=>{
                const imageUrl = images[idx];
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-[450px] aspect-square rounded-lg overflow-hidden border border-border dark:border-gray-700 bg-muted dark:bg-gray-800 mx-auto",
                    children: imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: imageUrl || "/placeholder.svg",
                        alt: "Explanation image ".concat(idx + 1),
                        className: "w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity",
                        onClick: ()=>openPreviewImage === null || openPreviewImage === void 0 ? void 0 : openPreviewImage(imageUrl),
                        onError: (e)=>{
                            const target = e.target;
                            target.src = "/placeholder.svg";
                            target.onerror = null; // Prevent infinite loop
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 2152,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-full flex items-center justify-center text-muted-foreground dark:text-gray-400 text-sm bg-muted/50 dark:bg-gray-800/50",
                        children: "Image ".concat(idx + 1)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                        lineNumber: 2164,
                        columnNumber: 17
                    }, this)
                }, idx, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
                    lineNumber: 2150,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
            lineNumber: 2141,
            columnNumber: 7
        }, this)
    }, item.id, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx",
        lineNumber: 2140,
        columnNumber: 5
    }, this);
}
_s4(RenderImages, "UMfCUYEPIIbXdpbXFKyH/04eWsI=");
_c5 = RenderImages;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "PreviewImageLightbox");
__turbopack_context__.k.register(_c1, "RichContentRenderer");
__turbopack_context__.k.register(_c2, "HtmlRenderer");
__turbopack_context__.k.register(_c3, "MarkdownToHtmlRenderer");
__turbopack_context__.k.register(_c4, "TableHtmlRenderer");
__turbopack_context__.k.register(_c5, "RenderImages");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=043f9_src_app_components_question-generator_rich-content-renderer_tsx_adca6d4d._.js.map