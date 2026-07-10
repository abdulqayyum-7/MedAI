(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MedicalReportModal",
    ()=>MedicalReportModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$separator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/separator.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/copy.js [client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/download.js [client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$shadow$2d$modal$2d$shell$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
// Simple toast notification function
const showToast = function(message) {
    let type = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'success';
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.className = "fixed top-4 right-4 z-50 px-4 py-2 rounded-md text-white font-medium ".concat(type === 'success' ? 'bg-green-600' : 'bg-red-600');
    toast.textContent = message;
    document.body.appendChild(toast);
    // Remove after 3 seconds
    setTimeout(()=>{
        document.body.removeChild(toast);
    }, 3000);
};
function MedicalReportModal(param) {
    let { isOpen, onClose, report, onResumeConversation, reportType = 'Clinical Summary' } = param;
    _s();
    const [isCopying, setIsCopying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDownloading, setIsDownloading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleCopyReport = async ()=>{
        if (!report) return;
        setIsCopying(true);
        try {
            var _report_structured;
            var _report_structured_fullReportMarkdown, _ref, _ref1;
            // Use raw_content if available (full LLM-generated report), otherwise fall back to findings
            const reportContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])((_ref1 = (_ref = (_report_structured_fullReportMarkdown = (_report_structured = report.structured) === null || _report_structured === void 0 ? void 0 : _report_structured.fullReportMarkdown) !== null && _report_structured_fullReportMarkdown !== void 0 ? _report_structured_fullReportMarkdown : report.raw_content) !== null && _ref !== void 0 ? _ref : report.findings) !== null && _ref1 !== void 0 ? _ref1 : "");
            const reportText = "\nMEDICAL REPORT\n==============\n\nPatient: ".concat(report.patient_name, "\nAge: ").concat(report.age, "\nGender: ").concat(report.gender, "\nReport Type: ").concat(report.report_type, "\nGenerated: ").concat(new Date(report.generated_at).toLocaleString(), "\n\n").concat(reportContent, "\n      ").trim();
            await navigator.clipboard.writeText(reportText);
            showToast('Report copied to clipboard', 'success');
        } catch (error) {
            showToast('Failed to copy report', 'error');
        } finally{
            setIsCopying(false);
        }
    };
    const handleDownloadPDF = async ()=>{
        if (!report) return;
        setIsDownloading(true);
        try {
            var _report_structured;
            var _report_structured_fullReportMarkdown, _ref, _ref1;
            // Use raw_content if available (full LLM-generated report), otherwise fall back to findings
            const reportContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])((_ref1 = (_ref = (_report_structured_fullReportMarkdown = (_report_structured = report.structured) === null || _report_structured === void 0 ? void 0 : _report_structured.fullReportMarkdown) !== null && _report_structured_fullReportMarkdown !== void 0 ? _report_structured_fullReportMarkdown : report.raw_content) !== null && _ref !== void 0 ? _ref : report.findings) !== null && _ref1 !== void 0 ? _ref1 : "");
            // Convert markdown to HTML for better display
            const formattedContent = reportContent.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
            // Create a simple HTML document for PDF generation
            const htmlContent = "\n        <!DOCTYPE html>\n        <html>\n        <head>\n          <title>Medical Report - ".concat(report.patient_name, '</title>\n          <style>\n            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }\n            .header { border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }\n            .section { margin-bottom: 25px; }\n            .patient-info { background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px; }\n            .timestamp { color: #6b7280; font-size: 0.9em; }\n            .report-content { white-space: pre-wrap; }\n          </style>\n        </head>\n        <body>\n          <div class="header">\n            <h1>Medical Report</h1>\n            <div class="patient-info">\n              <strong>Patient:</strong> ').concat(report.patient_name, "<br>\n              <strong>Age:</strong> ").concat(report.age, "<br>\n              <strong>Gender:</strong> ").concat(report.gender, "<br>\n              <strong>Report Type:</strong> ").concat(report.report_type, '\n            </div>\n            <div class="timestamp">Generated: ').concat(new Date(report.generated_at).toLocaleString(), '</div>\n          </div>\n          \n          <div class="section">\n            <div class="report-content">').concat(formattedContent, "</div>\n          </div>\n        </body>\n        </html>\n      ");
            // Create blob and download
            const blob = new Blob([
                htmlContent
            ], {
                type: 'text/html'
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = "medical-report-".concat(report.patient_name, "-").concat(new Date().toISOString().split('T')[0], ".html");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            showToast('Report downloaded successfully', 'success');
        } catch (error) {
            showToast('Failed to download report', 'error');
        } finally{
            setIsDownloading(false);
        }
    };
    const handleCloseAndResume = ()=>{
        onClose();
        onResumeConversation();
    };
    if (!report) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$shadow$2d$modal$2d$shell$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ShadowModalShell"], {
        open: isOpen,
        onOpenChange: (open)=>{
            if (!open) onClose();
        },
        title: "".concat(reportType, " Report"),
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
            className: "h-5 w-5 text-sky-600 dark:text-sky-400"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
            lineNumber: 182,
            columnNumber: 13
        }, void 0),
        badge: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
            variant: "secondary",
            className: "ml-1",
            children: report.report_type
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
            lineNumber: 184,
            columnNumber: 9
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                report.generated_at ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-gray-500",
                    children: [
                        "Generated: ",
                        new Date(report.generated_at).toLocaleString()
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                    lineNumber: 191,
                    columnNumber: 13
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                    className: "border border-gray-300 shadow-sm bg-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                            className: "pb-4 bg-gray-50 border-b border-gray-300",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                className: "flex items-center gap-2 text-xl text-black font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "h-5 w-5 text-black"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                        lineNumber: 200,
                                        columnNumber: 17
                                    }, this),
                                    "Medical Report"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                lineNumber: 199,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                            lineNumber: 198,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                            className: "pt-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-gray-300 bg-gradient-to-br from-slate-50 to-blue-50 p-6",
                                children: report.structured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalTestReportView"], {
                                    report: report.structured
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                    lineNumber: 207,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-600",
                                    children: "Structured report data is not available."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                    lineNumber: 209,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                lineNumber: 205,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                            lineNumber: 204,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                    lineNumber: 197,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$separator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                    lineNumber: 217,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-50 p-6 rounded-lg border border-gray-300",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row justify-between items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: handleCopyReport,
                                        disabled: isCopying,
                                        className: "flex items-center gap-2 bg-white hover:bg-gray-50 border-gray-400 text-black hover:text-black",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                                lineNumber: 229,
                                                columnNumber: 19
                                            }, this),
                                            isCopying ? 'Copying...' : 'Copy Report'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                        lineNumber: 223,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: handleDownloadPDF,
                                        disabled: isDownloading,
                                        className: "flex items-center gap-2 bg-white hover:bg-gray-50 border-gray-400 text-black hover:text-black",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                                lineNumber: 238,
                                                columnNumber: 19
                                            }, this),
                                            isDownloading ? 'Downloading...' : 'Download PDF'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                        lineNumber: 232,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                lineNumber: 222,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: onClose,
                                        className: "flex items-center gap-2 border-gray-400 text-white bg-gray-600 hover:bg-gray-700 hover:text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                                lineNumber: 249,
                                                columnNumber: 19
                                            }, this),
                                            "Close"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                        lineNumber: 244,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleCloseAndResume,
                                        className: "flex items-center gap-2 bg-black hover:bg-gray-800 text-white font-semibold px-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                                lineNumber: 256,
                                                columnNumber: 19
                                            }, this),
                                            "Continue Conversation"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                        lineNumber: 252,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                                lineNumber: 243,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                        lineNumber: 221,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
                    lineNumber: 220,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
            lineNumber: 189,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx",
        lineNumber: 176,
        columnNumber: 5
    }, this);
}
_s(MedicalReportModal, "qq4N5aWewnuqwfsAYMiAg/96n8Y=");
_c = MedicalReportModal;
var _c;
__turbopack_context__.k.register(_c, "MedicalReportModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReportTypeSelectionModal",
    ()=>ReportTypeSelectionModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/scan.js [client] (ecmascript) <export default as Scan>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/test-tube.js [client] (ecmascript) <export default as TestTube>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heart.js [client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$microscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Microscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/microscope.js [client] (ecmascript) <export default as Microscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const reportTypes = [
    {
        id: 'radiology',
        name: 'Radiology Report',
        description: 'X-ray, CT, MRI, and imaging findings',
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__["Scan"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 37,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    },
    {
        id: 'laboratory',
        name: 'Laboratory Report',
        description: 'Blood tests, urine analysis, and lab values',
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__["TestTube"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 44,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: 'bg-green-50 border-green-200 hover:bg-green-100'
    },
    {
        id: 'cardiology',
        name: 'Cardiology Report',
        description: 'ECG, Echo, and cardiovascular findings',
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 51,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: 'bg-red-50 border-red-200 hover:bg-red-100'
    },
    {
        id: 'pathology',
        name: 'Pathology Report',
        description: 'Biopsy, histopathology, and microscopic findings',
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$microscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Microscope$3e$__["Microscope"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 58,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: 'bg-purple-50 border-purple-200 hover:bg-purple-100'
    },
    {
        id: 'clinical',
        name: 'Clinical Summary',
        description: 'Comprehensive case overview and assessment',
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 65,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: 'bg-gray-50 border-gray-200 hover:bg-gray-100'
    }
];
function ReportTypeSelectionModal(param) {
    let { isOpen, onClose, onSelectReportType, isGenerating } = param;
    var _reportTypes_find, _reportTypes_find1;
    _s();
    const [selectedType, setSelectedType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [lastSelectedType, setLastSelectedType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Load last selected type from localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReportTypeSelectionModal.useEffect": ()=>{
            const saved = localStorage.getItem('lastSelectedReportType');
            if (saved) {
                setLastSelectedType(saved);
            }
        }
    }["ReportTypeSelectionModal.useEffect"], []);
    // Handle keyboard navigation
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReportTypeSelectionModal.useEffect": ()=>{
            if (!isOpen) return;
            const handleKeyDown = {
                "ReportTypeSelectionModal.useEffect.handleKeyDown": (event)=>{
                    if (event.key === 'Escape') {
                        onClose();
                    } else if (event.key === 'Enter' && selectedType) {
                        handleConfirm();
                    }
                }
            }["ReportTypeSelectionModal.useEffect.handleKeyDown"];
            document.addEventListener('keydown', handleKeyDown);
            return ({
                "ReportTypeSelectionModal.useEffect": ()=>document.removeEventListener('keydown', handleKeyDown)
            })["ReportTypeSelectionModal.useEffect"];
        }
    }["ReportTypeSelectionModal.useEffect"], [
        isOpen,
        selectedType,
        onClose
    ]);
    const handleSelectType = (typeId)=>{
        setSelectedType(typeId);
    };
    const handleConfirm = ()=>{
        if (selectedType) {
            // Save selection for next time
            localStorage.setItem('lastSelectedReportType', selectedType);
            onSelectReportType(selectedType);
        }
    };
    const handleQuickSelect = (typeId)=>{
        setSelectedType(typeId);
        localStorage.setItem('lastSelectedReportType', typeId);
        onSelectReportType(typeId);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "max-w-4xl max-h-[90vh] overflow-y-auto bg-white",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        className: "flex items-center gap-2 text-2xl font-bold text-black",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                className: "h-6 w-6 text-blue-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this),
                            "Select Report Type",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "ghost",
                                size: "icon",
                                onClick: onClose,
                                className: "ml-auto h-8 w-8",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 134,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                        lineNumber: 125,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                    lineNumber: 124,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-6",
                    children: [
                        lastSelectedType && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-blue-50 border border-blue-200 rounded-lg p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-sm font-medium text-blue-900 mb-2",
                                    children: "Quick Access"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 143,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>handleQuickSelect(lastSelectedType),
                                    disabled: isGenerating,
                                    className: "bg-blue-600 hover:bg-blue-700 text-white",
                                    children: isGenerating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "h-4 w-4 animate-spin mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                lineNumber: 151,
                                                columnNumber: 21
                                            }, this),
                                            "Generating..."
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                className: "h-4 w-4 mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                lineNumber: 156,
                                                columnNumber: 21
                                            }, this),
                                            "Generate ",
                                            (_reportTypes_find = reportTypes.find((t)=>t.id === lastSelectedType)) === null || _reportTypes_find === void 0 ? void 0 : _reportTypes_find.name
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 144,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                            children: reportTypes.map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "cursor-pointer transition-all duration-200 border-2 ".concat(selectedType === type.id ? 'border-blue-500 bg-blue-50 shadow-lg' : "".concat(type.color, " border-gray-200")),
                                    onClick: ()=>handleSelectType(type.id),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                        className: "p-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-center text-center space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 rounded-full ".concat(selectedType === type.id ? 'bg-blue-100' : 'bg-gray-100'),
                                                    children: type.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                    lineNumber: 178,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-semibold text-lg text-black",
                                                            children: type.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                            lineNumber: 184,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600 mt-1",
                                                            children: type.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                            lineNumber: 187,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                    lineNumber: 183,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                            lineNumber: 177,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this)
                                }, type.id, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 167,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                            lineNumber: 165,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center pt-4 border-t border-gray-200",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-gray-600",
                                    children: selectedType ? "Selected: ".concat((_reportTypes_find1 = reportTypes.find((t)=>t.id === selectedType)) === null || _reportTypes_find1 === void 0 ? void 0 : _reportTypes_find1.name) : 'Please select a report type'
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: onClose,
                                            className: "border-gray-400 text-gray-700 hover:bg-gray-50",
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                            lineNumber: 203,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: handleConfirm,
                                            disabled: !selectedType || isGenerating,
                                            className: "bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400",
                                            children: isGenerating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "h-4 w-4 animate-spin mr-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Generating..."
                                                ]
                                            }, void 0, true) : 'Generate Report'
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                            lineNumber: 210,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
            lineNumber: 123,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
_s(ReportTypeSelectionModal, "Cv5NWqmvjCSe/yHuo7HP70fPP8w=");
_c = ReportTypeSelectionModal;
var _c;
__turbopack_context__.k.register(_c, "ReportTypeSelectionModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReportManagementModal",
    ()=>ReportManagementModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$separator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/separator.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/download.js [client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/scan.js [client] (ecmascript) <export default as Scan>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/test-tube.js [client] (ecmascript) <export default as TestTube>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heart.js [client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$microscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Microscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/microscope.js [client] (ecmascript) <export default as Microscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/plus.js [client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$type$2d$selection$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$medical$2d$report$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
const reportTypeIcons = {
    radiology: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__["Scan"], {
        className: "h-4 w-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
        lineNumber: 45,
        columnNumber: 14
    }, ("TURBOPACK compile-time value", void 0)),
    laboratory: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__["TestTube"], {
        className: "h-4 w-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
        lineNumber: 46,
        columnNumber: 15
    }, ("TURBOPACK compile-time value", void 0)),
    cardiology: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
        className: "h-4 w-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
        lineNumber: 47,
        columnNumber: 15
    }, ("TURBOPACK compile-time value", void 0)),
    pathology: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$microscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Microscope$3e$__["Microscope"], {
        className: "h-4 w-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
        lineNumber: 48,
        columnNumber: 14
    }, ("TURBOPACK compile-time value", void 0)),
    clinical: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
        className: "h-4 w-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
        lineNumber: 49,
        columnNumber: 13
    }, ("TURBOPACK compile-time value", void 0))
};
const reportTypeColors = {
    radiology: "bg-blue-50 border-blue-200 text-blue-800",
    laboratory: "bg-green-50 border-green-200 text-green-800",
    cardiology: "bg-red-50 border-red-200 text-red-800",
    pathology: "bg-purple-50 border-purple-200 text-purple-800",
    clinical: "bg-yellow-50 border-yellow-200 text-yellow-800"
};
const ReportManagementModal = (param)=>{
    let { isOpen, onClose, onGenerateNew, medicalReport, isGeneratingReport, patientInfo, caseId } = param;
    var _this, _this1, _this2, _this3, _this4, _this5;
    _s();
    const [reports, setReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedReport, setSelectedReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showReportViewer, setShowReportViewer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showTypeSelection, setShowTypeSelection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Get reports from shadow mode store
    const { getAllReports } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"])();
    // Load reports from shadow mode store on component mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReportManagementModal.useEffect": ()=>{
            if (caseId) {
                const shadowModeReports = getAllReports();
                // Transform shadow mode reports to include id and reportType if missing
                const transformedReports = shadowModeReports.map({
                    "ReportManagementModal.useEffect.transformedReports": (report)=>({
                            ...report,
                            id: report.id || "report-".concat(report.timestamp),
                            reportType: report.type,
                            patientInfo: report.patientInfo || patientInfo
                        })
                }["ReportManagementModal.useEffect.transformedReports"]);
                setReports(transformedReports);
            }
        }
    }["ReportManagementModal.useEffect"], [
        caseId,
        getAllReports,
        patientInfo
    ]);
    // No need to save to localStorage - reports are managed by shadow mode store
    // Add new report when medicalReport changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReportManagementModal.useEffect": ()=>{
            if (medicalReport && !isGeneratingReport) {
                const newReport = {
                    id: "report-".concat(Date.now()),
                    type: medicalReport.report_type || medicalReport.type || "Clinical Summary",
                    reportType: medicalReport.report_type || medicalReport.type || "Clinical Summary",
                    summary: medicalReport.summary || medicalReport.findings || 'Report generated',
                    fullReport: medicalReport.fullReport || medicalReport.raw_content,
                    findings: medicalReport.findings || medicalReport.summary || 'No findings available',
                    impression: medicalReport.impression || medicalReport.summary || 'No impression available',
                    recommendations: medicalReport.recommendations || 'Follow-up as clinically indicated',
                    timestamp: medicalReport.generated_at || medicalReport.timestamp || new Date().toISOString(),
                    patientInfo: patientInfo
                };
                setReports({
                    "ReportManagementModal.useEffect": (prev)=>[
                            newReport,
                            ...prev
                        ]
                }["ReportManagementModal.useEffect"]);
            }
        }
    }["ReportManagementModal.useEffect"], [
        medicalReport,
        isGeneratingReport,
        patientInfo
    ]);
    const handleGenerateNew = ()=>{
        setShowTypeSelection(true);
    };
    const handleReportTypeSelected = (reportType)=>{
        setShowTypeSelection(false);
        onGenerateNew(reportType);
    };
    const handleViewReport = (report)=>{
        setSelectedReport(report);
        setShowReportViewer(true);
    };
    const handleDownloadReport = (report)=>{
        var _report_patientInfo;
        const reportType = report.reportType || report.type || "Clinical Summary";
        const reportText = "\n".concat(reportType, " Report\nGenerated: ").concat(new Date(report.timestamp).toLocaleString(), "\nPatient: ").concat(((_report_patientInfo = report.patientInfo) === null || _report_patientInfo === void 0 ? void 0 : _report_patientInfo.name) || "Unknown", "\n\nFINDINGS:\n").concat(report.findings || "No findings available", "\n\nIMPRESSION:\n").concat(report.impression || "No impression available", "\n\nRECOMMENDATIONS:\n").concat(report.recommendations || "Follow-up as clinically indicated", "\n    ").trim();
        const blob = new Blob([
            reportText
        ], {
            type: "text/plain"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "".concat(reportType.toLowerCase().replace(/\s+/g, "-"), "-report-").concat(new Date(report.timestamp).toISOString().split("T")[0], ".txt");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const formatTimestamp = (timestamp)=>{
        return new Date(timestamp).toLocaleString();
    };
    const getReportPreview = (report)=>{
        const findings = report.findings || report.summary || "";
        return findings.length > 100 ? findings.substring(0, 100) + "..." : findings;
    };
    var _age, _ref;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
                open: isOpen,
                onOpenChange: onClose,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
                    className: "max-w-4xl max-h-[80vh] overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    "Report Management"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                            lineNumber: 169,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col h-full",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleGenerateNew,
                                        disabled: isGeneratingReport,
                                        className: "w-full bg-blue-600 hover:bg-blue-700 text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "h-4 w-4 mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                lineNumber: 184,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            isGeneratingReport ? "Generating Report..." : "Generate New Report"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$separator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Separator"], {
                                    className: "my-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 overflow-y-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold mb-3",
                                            children: "Previous Reports"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                            lineNumber: 193,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        reports.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center py-8 text-gray-500",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                    className: "h-12 w-12 mx-auto mb-3 opacity-50"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "No reports generated yet"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                    lineNumber: 198,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm",
                                                    children: "Generate your first report to get started"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                            lineNumber: 196,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: reports.map((report)=>{
                                                var _report_patientInfo;
                                                const reportType = report.reportType || "Clinical Summary";
                                                const reportTypeLower = reportType.toLowerCase();
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                                    className: "hover:shadow-md transition-shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                                            className: "pb-3",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-3",
                                                                        children: [
                                                                            reportTypeIcons[reportTypeLower] || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                                className: "h-4 w-4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                lineNumber: 212,
                                                                                columnNumber: 66
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                                                        className: "text-base",
                                                                                        children: [
                                                                                            reportType,
                                                                                            " Report"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                        lineNumber: 214,
                                                                                        columnNumber: 31
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "flex items-center gap-2 text-sm text-gray-500",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                                className: "h-3 w-3"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                                lineNumber: 218,
                                                                                                columnNumber: 33
                                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                                            formatTimestamp(report.timestamp),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                                                className: "h-3 w-3 ml-2"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                                lineNumber: 220,
                                                                                                columnNumber: 33
                                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                                            ((_report_patientInfo = report.patientInfo) === null || _report_patientInfo === void 0 ? void 0 : _report_patientInfo.name) || "Unknown Patient"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                        lineNumber: 217,
                                                                                        columnNumber: 31
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                lineNumber: 213,
                                                                                columnNumber: 29
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                        lineNumber: 211,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                variant: "secondary",
                                                                                className: reportTypeColors[reportTypeLower] || "bg-gray-100",
                                                                                children: reportType
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                lineNumber: 226,
                                                                                columnNumber: 29
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex gap-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        size: "sm",
                                                                                        variant: "outline",
                                                                                        onClick: ()=>handleViewReport(report),
                                                                                        className: "h-8 w-8 p-0",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                                            className: "h-3 w-3"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                            lineNumber: 239,
                                                                                            columnNumber: 33
                                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                        lineNumber: 233,
                                                                                        columnNumber: 31
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        size: "sm",
                                                                                        variant: "outline",
                                                                                        onClick: ()=>handleDownloadReport(report),
                                                                                        className: "h-8 w-8 p-0",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                                                            className: "h-3 w-3"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                            lineNumber: 247,
                                                                                            columnNumber: 33
                                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                        lineNumber: 241,
                                                                                        columnNumber: 31
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                                lineNumber: 232,
                                                                                columnNumber: 29
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                        lineNumber: 225,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                lineNumber: 210,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                            lineNumber: 209,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                                            className: "pt-0",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 line-clamp-2",
                                                                children: getReportPreview(report)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                                lineNumber: 254,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                            lineNumber: 253,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, report.id, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                    lineNumber: 208,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                            lineNumber: 202,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                    lineNumber: 192,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 pt-4 border-t",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: onClose,
                                        className: "w-full",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-4 w-4 mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                                lineNumber: 272,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Close"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                        lineNumber: 267,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                                    lineNumber: 266,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                            lineNumber: 176,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                    lineNumber: 168,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$type$2d$selection$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ReportTypeSelectionModal"], {
                isOpen: showTypeSelection,
                onClose: ()=>setShowTypeSelection(false),
                onSelectReportType: handleReportTypeSelected,
                isGenerating: isGeneratingReport
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                lineNumber: 281,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            selectedReport && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$medical$2d$report$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MedicalReportModal"], {
                isOpen: showReportViewer,
                onClose: ()=>{
                    setShowReportViewer(false);
                    setSelectedReport(null);
                },
                report: {
                    report_type: selectedReport.reportType || selectedReport.type || "Clinical Summary",
                    patient_name: ((_this = selectedReport.patientInfo) === null || _this === void 0 ? void 0 : _this.name) || ((_this1 = patientInfo) === null || _this1 === void 0 ? void 0 : _this1.name) || "Patient",
                    age: (_ref = (_age = (_this2 = selectedReport.patientInfo) === null || _this2 === void 0 ? void 0 : _this2.age) !== null && _age !== void 0 ? _age : (_this3 = patientInfo) === null || _this3 === void 0 ? void 0 : _this3.age) !== null && _ref !== void 0 ? _ref : "—",
                    gender: ((_this4 = selectedReport.patientInfo) === null || _this4 === void 0 ? void 0 : _this4.gender) || ((_this5 = patientInfo) === null || _this5 === void 0 ? void 0 : _this5.gender) || "—",
                    findings: selectedReport.findings || selectedReport.summary || "",
                    impression: selectedReport.impression || "",
                    recommendations: selectedReport.recommendations || "",
                    generated_at: selectedReport.timestamp || new Date().toISOString(),
                    raw_content: selectedReport.fullReport || selectedReport.reportContent || selectedReport.summary || selectedReport.findings || "",
                    summary: selectedReport.summary,
                    fullReport: selectedReport.fullReport
                },
                reportType: selectedReport.reportType || selectedReport.type || "Clinical Summary",
                onResumeConversation: ()=>{
                    setShowReportViewer(false);
                    setSelectedReport(null);
                    onClose();
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx",
                lineNumber: 290,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(ReportManagementModal, "80yIUQxPDTRs+POOx/G+zTobfRk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"]
    ];
});
_c = ReportManagementModal;
var _c;
__turbopack_context__.k.register(_c, "ReportManagementModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SmartReportPopup",
    ()=>SmartReportPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/checkbox.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/brain.js [client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/test-tube.js [client] (ecmascript) <export default as TestTube>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/scan.js [client] (ecmascript) <export default as Scan>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/heart.js [client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const getTestIcon = (category)=>{
    switch(category){
        case 'imaging':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scan$3e$__["Scan"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                lineNumber: 33,
                columnNumber: 28
            }, ("TURBOPACK compile-time value", void 0));
        case 'lab':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$test$2d$tube$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TestTube$3e$__["TestTube"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                lineNumber: 34,
                columnNumber: 24
            }, ("TURBOPACK compile-time value", void 0));
        case 'special':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                lineNumber: 35,
                columnNumber: 28
            }, ("TURBOPACK compile-time value", void 0));
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                lineNumber: 36,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0));
    }
};
const getCategoryColor = (category)=>{
    switch(category){
        case 'imaging':
            return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-800 dark:text-blue-300';
        case 'lab':
            return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-800 dark:text-green-300';
        case 'special':
            return 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700 text-purple-800 dark:text-purple-300';
        default:
            return 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-300';
    }
};
function SmartReportPopup(param) {
    let { isOpen, onClose, onGenerateReports, detectedTests, isGenerating, doctorThought } = param;
    _s();
    const [selectedTests, setSelectedTests] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [isAnimating, setIsAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Auto-select high confidence tests when popup opens
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SmartReportPopup.useEffect": ()=>{
            if (!isOpen || detectedTests.length === 0) return;
            const highConfidenceTests = detectedTests.filter({
                "SmartReportPopup.useEffect.highConfidenceTests": (test)=>test.confidence > 0.7
            }["SmartReportPopup.useEffect.highConfidenceTests"]).map({
                "SmartReportPopup.useEffect.highConfidenceTests": (test)=>"".concat(test.type, "-").concat(test.category)
            }["SmartReportPopup.useEffect.highConfidenceTests"]);
            setSelectedTests(new Set(highConfidenceTests));
        }
    }["SmartReportPopup.useEffect"], [
        detectedTests,
        isOpen
    ]);
    if (!isOpen) {
        return null;
    }
    const handleTestToggle = (test)=>{
        const testKey = "".concat(test.type, "-").concat(test.category);
        const newSelected = new Set(selectedTests);
        if (newSelected.has(testKey)) {
            newSelected.delete(testKey);
        } else {
            newSelected.add(testKey);
        }
        setSelectedTests(newSelected);
    };
    const handleGenerate = ()=>{
        setIsAnimating(true);
        const selected = detectedTests.filter((test)=>selectedTests.has("".concat(test.type, "-").concat(test.category)));
        setTimeout(()=>{
            onGenerateReports(selected);
            setIsAnimating(false);
        }, 300);
    };
    const handleSkip = ()=>{
        setIsAnimating(true);
        setTimeout(()=>{
            onClose();
            setIsAnimating(false);
        }, 300);
    };
    const selectedCount = selectedTests.size;
    const totalCount = detectedTests.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "max-w-2xl max-h-[80vh] overflow-hidden bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    scale: 0.95
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                exit: {
                    opacity: 0,
                    scale: 0.95
                },
                transition: {
                    duration: 0.2
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                        className: "space-y-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                        className: "w-6 h-6 text-white"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 123,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                    lineNumber: 122,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            className: "text-2xl font-bold text-gray-900 dark:text-white",
                                            children: "Doctor's Recommendation"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                            lineNumber: 126,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-600 dark:text-gray-400 mt-1",
                                            children: "Based on the doctor's clinical reasoning"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                    lineNumber: 125,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                            lineNumber: 121,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                className: "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                    className: "p-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                className: "w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                lineNumber: 141,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-semibold text-gray-900 dark:text-white mb-2",
                                                        children: "Doctor's Clinical Reasoning:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                        lineNumber: 143,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic",
                                                        children: [
                                                            '"',
                                                            doctorThought,
                                                            '"'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                        lineNumber: 144,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                lineNumber: 142,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 140,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                children: "Recommended Tests"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                lineNumber: 155,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                variant: "secondary",
                                                className: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700",
                                                children: [
                                                    selectedCount,
                                                    " of ",
                                                    totalCount,
                                                    " selected"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                lineNumber: 158,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2 max-h-60 overflow-y-auto",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            children: detectedTests.map((test, index)=>{
                                                const testKey = "".concat(test.type, "-").concat(test.category);
                                                const isSelected = selectedTests.has(testKey);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    initial: {
                                                        opacity: 0,
                                                        y: 20
                                                    },
                                                    animate: {
                                                        opacity: 1,
                                                        y: 0
                                                    },
                                                    exit: {
                                                        opacity: 0,
                                                        y: -20
                                                    },
                                                    transition: {
                                                        delay: index * 0.1
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                                        className: "cursor-pointer transition-all duration-200 hover:shadow-md dark:hover:shadow-slate-800/50 ".concat(isSelected ? 'ring-2 ring-blue-500 dark:ring-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-slate-800/50'),
                                                        onClick: ()=>handleTestToggle(test),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                                            className: "p-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                                                        checked: isSelected,
                                                                        onChange: ()=>handleTestToggle(test),
                                                                        className: "flex-shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                        lineNumber: 187,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-2 flex-shrink-0",
                                                                        children: [
                                                                            getTestIcon(test.category),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                variant: "outline",
                                                                                className: "text-xs ".concat(getCategoryColor(test.category)),
                                                                                children: test.category.toUpperCase()
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                                lineNumber: 195,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                        lineNumber: 193,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1 min-w-0",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                className: "font-medium text-gray-900 dark:text-white truncate",
                                                                                children: test.type
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                                lineNumber: 204,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs text-gray-500 dark:text-gray-400",
                                                                                children: [
                                                                                    "Confidence: ",
                                                                                    Math.round(test.confidence * 100),
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                                lineNumber: 207,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                        lineNumber: 203,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    test.confidence > 0.8 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                        className: "w-4 h-4 text-green-500 dark:text-green-400 flex-shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                        lineNumber: 213,
                                                                        columnNumber: 33
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                                lineNumber: 186,
                                                                columnNumber: 29
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                            lineNumber: 185,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 25
                                                    }, this)
                                                }, testKey, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 23
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                            lineNumber: 164,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 163,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: handleSkip,
                                        disabled: isGenerating || isAnimating,
                                        className: "flex items-center gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                lineNumber: 233,
                                                columnNumber: 17
                                            }, this),
                                            "Skip for Now"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 227,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleGenerate,
                                        disabled: selectedCount === 0 || isGenerating || isAnimating,
                                        className: "flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white shadow-lg",
                                        children: isGenerating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "w-4 h-4 animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                    lineNumber: 244,
                                                    columnNumber: 21
                                                }, this),
                                                "Generating..."
                                            ]
                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                                    lineNumber: 249,
                                                    columnNumber: 21
                                                }, this),
                                                "Generate Selected Reports (",
                                                selectedCount,
                                                ")"
                                            ]
                                        }, void 0, true)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                        lineNumber: 237,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                                lineNumber: 226,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
                lineNumber: 114,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
            lineNumber: 113,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
_s(SmartReportPopup, "Tff3MMhe7hoHT1/g3oqnJJTEnrE=");
_c = SmartReportPopup;
var _c;
__turbopack_context__.k.register(_c, "SmartReportPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnimatedReportCards",
    ()=>AnimatedReportCards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/scroll-area.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/download.js [client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/copy.js [client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye-off.js [client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
function getReportMarkdownBody(report) {
    var _report_reportContent, _report_reportContent1, _report_reportContent2;
    return (((_report_reportContent = report.reportContent) === null || _report_reportContent === void 0 ? void 0 : _report_reportContent.reportContent) || ((_report_reportContent1 = report.reportContent) === null || _report_reportContent1 === void 0 ? void 0 : _report_reportContent1.fullReport) || report.summary || ((_report_reportContent2 = report.reportContent) === null || _report_reportContent2 === void 0 ? void 0 : _report_reportContent2.summary) || '').trim();
}
function getReportPreviewMarkdown(report) {
    let maxLen = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 480;
    var _report_reportContent;
    const summary = (((_report_reportContent = report.reportContent) === null || _report_reportContent === void 0 ? void 0 : _report_reportContent.summary) || report.summary || '').trim();
    const full = getReportMarkdownBody(report);
    const source = summary && summary.length < 220 && !/^#{1,6}\s/m.test(summary) ? summary : full || summary;
    if (!source) return 'No content available';
    return source.length > maxLen ? "".concat(source.slice(0, maxLen), "…") : source;
}
const previewMarkdownClass = '[&_h1]:text-sm [&_h1]:font-semibold [&_h1]:mb-1 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mb-1 [&_h3]:text-xs [&_h3]:font-semibold [&_p]:text-sm [&_p]:mb-1 [&_p]:leading-snug [&_ul]:text-sm [&_li]:text-sm';
const getReportIcon = (reportType)=>{
    if (!reportType || typeof reportType !== 'string') {
        console.warn('getReportIcon: Invalid reportType:', reportType);
        return '📋';
    }
    const type = reportType.toLowerCase();
    if (type.includes('ct') || type.includes('mri') || type.includes('x-ray')) return '🩻';
    if (type.includes('blood') || type.includes('lab')) return '🧪';
    if (type.includes('ecg') || type.includes('ekg')) return '❤️';
    if (type.includes('neuro')) return '🧠';
    return '📋';
};
const getReportColor = (reportType)=>{
    if (!reportType || typeof reportType !== 'string') {
        console.warn('getReportColor: Invalid reportType:', reportType);
        return 'border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-800';
    }
    const type = reportType.toLowerCase();
    if (type.includes('ct') || type.includes('mri') || type.includes('x-ray')) return 'border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20';
    if (type.includes('blood') || type.includes('lab')) return 'border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/20';
    if (type.includes('ecg') || type.includes('ekg')) return 'border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20';
    if (type.includes('neuro')) return 'border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-900/20';
    return 'border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-800';
};
function AnimatedReportCards(param) {
    let { reports, onContinueConversation, onReportAction, onReportClick, isGenerating = false, generationProgress } = param;
    _s();
    const [expandedReports, setExpandedReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [isSliding, setIsSliding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggleExpanded = (reportId)=>{
        const newExpanded = new Set(expandedReports);
        if (newExpanded.has(reportId)) {
            newExpanded.delete(reportId);
        } else {
            newExpanded.add(reportId);
        }
        setExpandedReports(newExpanded);
    };
    const handleContinue = ()=>{
        setIsSliding(true);
        setTimeout(()=>{
            onContinueConversation();
            setIsSliding(false);
        }, 500);
    };
    const formatTimestamp = (timestamp)=>{
        return new Date(timestamp).toLocaleString();
    };
    const copyReport = (report)=>{
        var _report_reportContent, _report_reportContent1, _report_patientInfo;
        const reportType = report.type || report.reportType || 'Unknown Report';
        const reportId = report.id || "".concat(report.type, "-").concat(report.timestamp);
        // Get the full report content
        const reportContent = ((_report_reportContent = report.reportContent) === null || _report_reportContent === void 0 ? void 0 : _report_reportContent.reportContent) || ((_report_reportContent1 = report.reportContent) === null || _report_reportContent1 === void 0 ? void 0 : _report_reportContent1.fullReport) || report.summary || 'Report content not available';
        const reportText = "\n".concat(reportType, " Report\nGenerated: ").concat(formatTimestamp(report.timestamp), "\nPatient: ").concat(((_report_patientInfo = report.patientInfo) === null || _report_patientInfo === void 0 ? void 0 : _report_patientInfo.name) || 'Unknown', "\n\n").concat(reportContent, "\n    ").trim();
        // Use clipboard API with fallback
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(reportText).then(()=>{
                console.log('Report copied to clipboard');
                onReportAction === null || onReportAction === void 0 ? void 0 : onReportAction(reportId, 'copy');
            }).catch((err)=>{
                console.error('Failed to copy to clipboard:', err);
                // Fallback to text selection
                fallbackCopyTextToClipboard(reportText);
            });
        } else {
            // Fallback for older browsers
            fallbackCopyTextToClipboard(reportText);
        }
    };
    const fallbackCopyTextToClipboard = (text)=>{
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            console.log('Report copied to clipboard (fallback)');
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }
        document.body.removeChild(textArea);
    };
    const downloadReport = (report)=>{
        var _report_reportContent, _report_reportContent1, _report_patientInfo;
        const reportType = report.type || report.reportType || 'Unknown Report';
        const reportId = report.id || "".concat(report.type, "-").concat(report.timestamp);
        // Get the full report content
        const reportContent = ((_report_reportContent = report.reportContent) === null || _report_reportContent === void 0 ? void 0 : _report_reportContent.reportContent) || ((_report_reportContent1 = report.reportContent) === null || _report_reportContent1 === void 0 ? void 0 : _report_reportContent1.fullReport) || report.summary || 'Report content not available';
        const reportText = "\n".concat(reportType, " Report\nGenerated: ").concat(formatTimestamp(report.timestamp), "\nPatient: ").concat(((_report_patientInfo = report.patientInfo) === null || _report_patientInfo === void 0 ? void 0 : _report_patientInfo.name) || 'Unknown', "\n\n").concat(reportContent, "\n    ").trim();
        // Create and download the file
        const blob = new Blob([
            reportText
        ], {
            type: 'text/plain'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "".concat(reportType.toLowerCase().replace(/\s+/g, '-'), "-report-").concat(new Date(report.timestamp).toISOString().split('T')[0], ".txt");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        onReportAction === null || onReportAction === void 0 ? void 0 : onReportAction(reportId, 'download');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            isGenerating && generationProgress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    y: -20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                className: "bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-700 dark:border-blue-500 rounded-lg p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                            className: "w-5 h-5 animate-spin text-blue-400 dark:text-blue-300"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                            lineNumber: 237,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium text-gray-900 dark:text-gray-100",
                                    children: "Generating Reports..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                    lineNumber: 239,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full",
                                        initial: {
                                            width: 0
                                        },
                                        animate: {
                                            width: "".concat(generationProgress.completed / generationProgress.total * 100, "%")
                                        },
                                        transition: {
                                            duration: 0.5
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                        lineNumber: 243,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                    lineNumber: 242,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-600 dark:text-gray-300 mt-1",
                                    children: [
                                        generationProgress.completed,
                                        " of ",
                                        generationProgress.total,
                                        " reports completed"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                    lineNumber: 252,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                            lineNumber: 238,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                    lineNumber: 236,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                lineNumber: 231,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: reports.map((report, index)=>{
                    var _report_patientInfo, _report_reportContent, _report_reportContent1, _report_reportContent2;
                    const reportId = report.id || "".concat(report.type, "-").concat(report.timestamp, "-").concat(index);
                    const isExpanded = expandedReports.has(reportId);
                    const reportType = report.type || report.reportType || 'Unknown Report';
                    const icon = getReportIcon(reportType);
                    const colorClass = getReportColor(reportType);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 50,
                            scale: 0.95
                        },
                        animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                                delay: index * 0.1
                            }
                        },
                        exit: {
                            opacity: 0,
                            y: -50,
                            scale: 0.95,
                            transition: {
                                duration: 0.3
                            }
                        },
                        className: "transition-all duration-300 ".concat(isSliding ? 'transform -translate-x-full opacity-0' : ''),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                            className: "border-2 ".concat(colorClass, " hover:shadow-lg dark:hover:shadow-slate-900/50 transition-all duration-200 ").concat(onReportClick ? 'cursor-pointer' : ''),
                            onClick: (e)=>{
                                // Only trigger if clicking on the card itself, not buttons
                                if (e.target.closest('button')) {
                                    return;
                                }
                                onReportClick === null || onReportClick === void 0 ? void 0 : onReportClick(index);
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                    className: "pb-3",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-2xl",
                                                        children: icon
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                        lineNumber: 300,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                                className: "text-lg font-semibold text-gray-900 dark:text-gray-100",
                                                                children: reportType
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                lineNumber: 302,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                        lineNumber: 306,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    formatTimestamp(report.timestamp),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                        className: "w-3 h-3 ml-2"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                        lineNumber: 308,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    ((_report_patientInfo = report.patientInfo) === null || _report_patientInfo === void 0 ? void 0 : _report_patientInfo.name) || 'Unknown Patient'
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                lineNumber: 305,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                        lineNumber: 301,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 299,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    size: "sm",
                                                    onClick: ()=>toggleExpanded(reportId),
                                                    className: "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100",
                                                    children: [
                                                        isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 321,
                                                            columnNumber: 39
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 321,
                                                            columnNumber: 72
                                                        }, this),
                                                        isExpanded ? 'Collapse' : 'Expand'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                    lineNumber: 315,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 314,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                        lineNumber: 298,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                    lineNumber: 297,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                    className: "pt-0",
                                    children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            height: 0
                                        },
                                        animate: {
                                            opacity: 1,
                                            height: 'auto'
                                        },
                                        exit: {
                                            opacity: 0,
                                            height: 0
                                        },
                                        transition: {
                                            duration: 0.3
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                                className: "h-80 w-full",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4 pr-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-4 dark:border-slate-700 dark:from-slate-900 dark:to-blue-950",
                                                            children: report.structured || ((_report_reportContent = report.reportContent) === null || _report_reportContent === void 0 ? void 0 : _report_reportContent.structured) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalTestReportView"], {
                                                                report: report.structured || report.reportContent.structured
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                lineNumber: 340,
                                                                columnNumber: 31
                                                            }, this) : getReportMarkdownBody(report) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                                                                className: "text-slate-800 dark:text-slate-200",
                                                                children: getReportMarkdownBody(report)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                lineNumber: 347,
                                                                columnNumber: 31
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-slate-600 dark:text-slate-400",
                                                                children: "Structured report data is not available for this entry."
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                lineNumber: 351,
                                                                columnNumber: 31
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 338,
                                                            columnNumber: 27
                                                        }, this),
                                                        report.doctorThoughtContext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-blue-900 dark:text-blue-300 mb-2",
                                                                    children: "Doctor's Clinical Reasoning"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                    lineNumber: 361,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm text-blue-800 dark:text-blue-200 italic",
                                                                    children: [
                                                                        '"',
                                                                        report.doctorThoughtContext,
                                                                        '"'
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                    lineNumber: 364,
                                                                    columnNumber: 31
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 360,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 336,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                className: "flex items-center justify-between pt-4 border-t mt-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                            variant: "outline",
                                                            size: "sm",
                                                            onClick: ()=>copyReport(report),
                                                            className: "flex items-center gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                    lineNumber: 381,
                                                                    columnNumber: 29
                                                                }, this),
                                                                "Copy"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 375,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                            variant: "outline",
                                                            size: "sm",
                                                            onClick: ()=>downloadReport(report),
                                                            className: "flex items-center gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                                    lineNumber: 390,
                                                                    columnNumber: 29
                                                                }, this),
                                                                "Download"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                            lineNumber: 384,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                    lineNumber: 374,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 373,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                        lineNumber: 330,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400",
                                                children: "Preview"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 398,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                className: "max-h-[4.5rem] overflow-hidden text-gray-700 dark:text-gray-200 ".concat(previewMarkdownClass),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                                                    className: previewMarkdownClass,
                                                    children: getReportPreviewMarkdown(report)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                    lineNumber: 404,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 401,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "secondary",
                                                        className: "text-xs bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300",
                                                        children: ((_report_reportContent1 = report.reportContent) === null || _report_reportContent1 === void 0 ? void 0 : _report_reportContent1.report_type) || ((_report_reportContent2 = report.reportContent) === null || _report_reportContent2 === void 0 ? void 0 : _report_reportContent2.type) || reportType
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                        lineNumber: 409,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-gray-500 dark:text-gray-400",
                                                        children: "Click to expand for full report"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                        lineNumber: 412,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                                lineNumber: 408,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                        lineNumber: 397,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                                    lineNumber: 328,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                            lineNumber: 287,
                            columnNumber: 15
                        }, this)
                    }, reportId, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                        lineNumber: 270,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            reports.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    delay: reports.length * 0.1 + 0.3
                },
                className: "flex justify-center pt-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                    onClick: handleContinue,
                    disabled: isGenerating,
                    className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                            className: "w-5 h-5 mr-2"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                            lineNumber: 438,
                            columnNumber: 13
                        }, this),
                        "Continue Conversation"
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                    lineNumber: 433,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
                lineNumber: 427,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
_s(AnimatedReportCards, "y7I0gwNpfq0ainWNNGIYYrgQiQE=");
_c = AnimatedReportCards;
var _c;
__turbopack_context__.k.register(_c, "AnimatedReportCards");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CaseCompletionPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/play.js [client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [client] (ecmascript) <export default as RotateCcw>");
"use client";
;
;
;
;
function CaseCompletionPopup(param) {
    let { isOpen, onClose, onContinueCase, onStartNew, incompleteCase, incompleteSession } = param;
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "w-full max-w-md mx-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                className: "h-8 w-8 text-amber-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                            className: "text-xl font-semibold text-gray-900",
                            children: "Incomplete Case Detected"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600 mb-4",
                                    children: "You have an incomplete case in progress. Would you like to continue with the previous case or start a new one?"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, this),
                                incompleteCase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-gray-50 rounded-lg p-4 mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-semibold text-gray-900 mb-2",
                                            children: "Previous Case:"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                            lineNumber: 47,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-600",
                                            children: incompleteCase.title
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                            lineNumber: 48,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mt-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full",
                                                    children: incompleteCase.specialty
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                                    lineNumber: 50,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full",
                                                    children: incompleteCase.difficulty
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                                    lineNumber: 53,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                            lineNumber: 49,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                    lineNumber: 46,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: onStartNew,
                                    variant: "outline",
                                    className: "flex-1 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        "Start New Case"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: onContinueCase,
                                    className: "flex-1 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this),
                                        "Continue Previous"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: onClose,
                                variant: "ghost",
                                className: "text-gray-500 hover:text-gray-700",
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c = CaseCompletionPopup;
var _c;
__turbopack_context__.k.register(_c, "CaseCompletionPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ShadowModeContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$learning$2d$client$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-learning-client.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$enhanced$2d$learning$2d$interface$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowMedprepAuth$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/useShadowMedprepAuth.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowModeState$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/useShadowModeState.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$case$2d$completion$2d$popup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/case-completion-popup.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$play$2d$resume$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-play-resume.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-merge.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$replay$2d$mode$2d$interface$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/replay-mode-interface.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
function ShadowModeContent(param) {
    let { isFullScreen = false } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const containerClass = isFullScreen ? "min-h-screen bg-background p-6" : "p-6";
    const maxWidthClass = isFullScreen ? "max-w-7xl mx-auto space-y-6" : "space-y-6";
    const { isAuthenticated, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowMedprepAuth$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowMedprepAuth"])();
    // Use custom hook for persistent state management
    const shadowModeState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowModeState$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeState"])();
    const { viewMode, selectedCase, currentSession, setViewMode, setSelectedCase, setCurrentSession, clearState: clearShadowModeState, hasIncompleteCase, getIncompleteCase, setInitializationFlag, markCaseAsCompleted } = shadowModeState;
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [nurseReportData, setNurseReportData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isGeneratingNurseReport, setIsGeneratingNurseReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Replay mode state
    const [showReplayMode, setShowReplayMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isStartingSimulation, setIsStartingSimulation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [replayModeEnabled, setReplayModeEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Popup state for incomplete case handling
    const [showIncompleteCasePopup, setShowIncompleteCasePopup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [incompleteCaseData, setIncompleteCaseData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        case: null,
        session: null
    });
    // Shadow mode store for replay functionality
    const { startReplayMode, exitReplayMode, addReplayState, isReplayMode, replayStates } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"])();
    const bootstrapCaseIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /** Tracks prior `user?.id` from the shadow auth hook (empty string = hook not synced yet). */ const shadowHookUserIdForBootstrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    const shadowMedprepSyncTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const latestSessionForMedprepSyncRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const shadowMedprepSyncLockRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const shadowMedprepSyncAgainRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const shadowMedprepPersistRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({
        "ShadowModeContent.useRef[shadowMedprepPersistRef]": ()=>{}
    }["ShadowModeContent.useRef[shadowMedprepPersistRef]"]);
    const conversationIdFromRoute = router.isReady ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["trimMedprepConversationIdQuery"])(router.query.conversationId) : "";
    shadowMedprepPersistRef.current = ()=>{
        void (async ()=>{
            if (shadowMedprepSyncLockRef.current) {
                shadowMedprepSyncAgainRef.current = true;
                return;
            }
            shadowMedprepSyncLockRef.current = true;
            shadowMedprepSyncAgainRef.current = false;
            try {
                for(let pass = 0; pass < 12; pass++){
                    const latest = latestSessionForMedprepSyncRef.current;
                    if (!(latest === null || latest === void 0 ? void 0 : latest.conversationId)) break;
                    const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser(), {
                        maxMs: 5000,
                        stepMs: 50
                    });
                    if (!uid || uid === "anonymous") break;
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["appendShadowMedprepConversationMessages"])({
                        conversationId: latest.conversationId,
                        userId: uid,
                        session: latest
                    });
                    const shadowStore = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
                    var _shadowStore_sessionPhase, _ref, _latest_shadowInitialSnapshot, _ref1;
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["patchShadowMedprepConversationProgress"])({
                        conversationId: latest.conversationId,
                        userId: uid,
                        session: latest,
                        shadowProgressExtras: {
                            sessionPhase: (_ref = (_shadowStore_sessionPhase = shadowStore.sessionPhase) !== null && _shadowStore_sessionPhase !== void 0 ? _shadowStore_sessionPhase : latest.shadowPhase) !== null && _ref !== void 0 ? _ref : "initial",
                            initialSessionSnapshot: (_ref1 = (_latest_shadowInitialSnapshot = latest.shadowInitialSnapshot) !== null && _latest_shadowInitialSnapshot !== void 0 ? _latest_shadowInitialSnapshot : shadowStore.initialSessionData) !== null && _ref1 !== void 0 ? _ref1 : undefined,
                            initialMessageCount: latest.shadowInitialMessageCount,
                            soapNote: latest.shadowSoapNote,
                            prescription: latest.shadowPrescription
                        }
                    });
                    if (!shadowMedprepSyncAgainRef.current) break;
                }
            } catch (e) {
            // Network / dev-server restart — session stays in memory; next sync will retry
            } finally{
                shadowMedprepSyncLockRef.current = false;
                if (shadowMedprepSyncAgainRef.current) {
                    shadowMedprepSyncAgainRef.current = false;
                    queueMicrotask(()=>{
                        shadowMedprepPersistRef.current();
                    });
                }
            }
        })();
    };
    const scheduleShadowMedprepPersist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ShadowModeContent.useCallback[scheduleShadowMedprepPersist]": ()=>{
            if (shadowMedprepSyncTimerRef.current) clearTimeout(shadowMedprepSyncTimerRef.current);
            shadowMedprepSyncTimerRef.current = setTimeout({
                "ShadowModeContent.useCallback[scheduleShadowMedprepPersist]": ()=>{
                    shadowMedprepSyncTimerRef.current = null;
                    shadowMedprepPersistRef.current();
                }
            }["ShadowModeContent.useCallback[scheduleShadowMedprepPersist]"], 350);
        }
    }["ShadowModeContent.useCallback[scheduleShadowMedprepPersist]"], []);
    const persistShadowSessionNow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ShadowModeContent.useCallback[persistShadowSessionNow]": async (session)=>{
            if (!session.conversationId) return;
            const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])({
                "ShadowModeContent.useCallback[persistShadowSessionNow]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser()
            }["ShadowModeContent.useCallback[persistShadowSessionNow]"], {
                maxMs: 8000,
                stepMs: 50
            });
            if (!uid || uid === "anonymous") return;
            const working = {
                ...session
            };
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["appendShadowMedprepConversationMessages"])({
                conversationId: working.conversationId,
                userId: uid,
                session: working
            });
            const shadowStore = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
            var _shadowStore_sessionPhase, _ref, _working_shadowInitialSnapshot, _ref1;
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["patchShadowMedprepConversationProgress"])({
                conversationId: working.conversationId,
                userId: uid,
                session: working,
                shadowProgressExtras: {
                    sessionPhase: (_ref = (_shadowStore_sessionPhase = shadowStore.sessionPhase) !== null && _shadowStore_sessionPhase !== void 0 ? _shadowStore_sessionPhase : working.shadowPhase) !== null && _ref !== void 0 ? _ref : "initial",
                    initialSessionSnapshot: (_ref1 = (_working_shadowInitialSnapshot = working.shadowInitialSnapshot) !== null && _working_shadowInitialSnapshot !== void 0 ? _working_shadowInitialSnapshot : shadowStore.initialSessionData) !== null && _ref1 !== void 0 ? _ref1 : undefined,
                    initialMessageCount: working.shadowInitialMessageCount,
                    soapNote: working.shadowSoapNote,
                    prescription: working.shadowPrescription
                }
            });
        }
    }["ShadowModeContent.useCallback[persistShadowSessionNow]"], []);
    /** Follow-up finished: mark COMPLETED in MedPrep so the case leaves “Resume a session”. */ const handleFinalizeShadowCase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ShadowModeContent.useCallback[handleFinalizeShadowCase]": async ()=>{
            var _latestSessionForMedprepSyncRef_current;
            const latest = (_latestSessionForMedprepSyncRef_current = latestSessionForMedprepSyncRef.current) !== null && _latestSessionForMedprepSyncRef_current !== void 0 ? _latestSessionForMedprepSyncRef_current : currentSession;
            if (!(latest === null || latest === void 0 ? void 0 : latest.conversationId)) return;
            const shadowStore = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
            var _shadowStore_sessionPhase, _ref;
            const phase = (_ref = (_shadowStore_sessionPhase = shadowStore.sessionPhase) !== null && _shadowStore_sessionPhase !== void 0 ? _shadowStore_sessionPhase : latest.shadowPhase) !== null && _ref !== void 0 ? _ref : "initial";
            if (phase !== "follow-up") {
                console.warn("[Shadow] Finalize skipped — not in follow-up phase");
                return;
            }
            if (shadowMedprepSyncTimerRef.current) {
                clearTimeout(shadowMedprepSyncTimerRef.current);
                shadowMedprepSyncTimerRef.current = null;
            }
            const completed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeShadowSessionFields"])({
                ...latest,
                isComplete: true,
                shadowPhase: "follow-up"
            }, latest);
            setCurrentSession(completed);
            latestSessionForMedprepSyncRef.current = completed;
            markCaseAsCompleted(latest.caseId);
            await persistShadowSessionNow(completed);
            if ("TURBOPACK compile-time truthy", 1) {
                localStorage.removeItem("shadow-mode-current-session");
                localStorage.removeItem("shadow-mode-selected-case");
            }
        }
    }["ShadowModeContent.useCallback[handleFinalizeShadowCase]"], [
        currentSession,
        setCurrentSession,
        markCaseAsCompleted,
        persistShadowSessionNow
    ]);
    const handleSessionUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ShadowModeContent.useCallback[handleSessionUpdate]": (session)=>{
            var _prev_supervisorInterventions, _merged_supervisorInterventions;
            const prev = latestSessionForMedprepSyncRef.current;
            const withId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeSessionConversationId"])(session, prev, conversationIdFromRoute);
            const merged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeShadowSessionFields"])(withId, prev !== null && prev !== void 0 ? prev : undefined);
            setCurrentSession(merged);
            latestSessionForMedprepSyncRef.current = merged;
            if (!merged.conversationId) return;
            if (merged.isComplete) {
                if (shadowMedprepSyncTimerRef.current) {
                    clearTimeout(shadowMedprepSyncTimerRef.current);
                    shadowMedprepSyncTimerRef.current = null;
                }
                shadowMedprepPersistRef.current();
                return;
            }
            var _prev_supervisorInterventions_length;
            const prevIv = (_prev_supervisorInterventions_length = prev === null || prev === void 0 ? void 0 : (_prev_supervisorInterventions = prev.supervisorInterventions) === null || _prev_supervisorInterventions === void 0 ? void 0 : _prev_supervisorInterventions.length) !== null && _prev_supervisorInterventions_length !== void 0 ? _prev_supervisorInterventions_length : 0;
            var _merged_supervisorInterventions_length;
            const nextIv = (_merged_supervisorInterventions_length = (_merged_supervisorInterventions = merged.supervisorInterventions) === null || _merged_supervisorInterventions === void 0 ? void 0 : _merged_supervisorInterventions.length) !== null && _merged_supervisorInterventions_length !== void 0 ? _merged_supervisorInterventions_length : 0;
            if (nextIv > prevIv) {
                if (shadowMedprepSyncTimerRef.current) {
                    clearTimeout(shadowMedprepSyncTimerRef.current);
                    shadowMedprepSyncTimerRef.current = null;
                }
                shadowMedprepPersistRef.current();
                return;
            }
            if (merged.diagnosisReady === true && (prev === null || prev === void 0 ? void 0 : prev.diagnosisReady) !== true) {
                if (shadowMedprepSyncTimerRef.current) {
                    clearTimeout(shadowMedprepSyncTimerRef.current);
                    shadowMedprepSyncTimerRef.current = null;
                }
                shadowMedprepPersistRef.current();
                return;
            }
            scheduleShadowMedprepPersist();
        }
    }["ShadowModeContent.useCallback[handleSessionUpdate]"], [
        conversationIdFromRoute,
        scheduleShadowMedprepPersist,
        setCurrentSession
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            return ({
                "ShadowModeContent.useEffect": ()=>{
                    if (shadowMedprepSyncTimerRef.current) {
                        clearTimeout(shadowMedprepSyncTimerRef.current);
                        shadowMedprepSyncTimerRef.current = null;
                    }
                    const latest = latestSessionForMedprepSyncRef.current;
                    if (!latest) return;
                    const conversationId = latest.conversationId;
                    if (!conversationId) return;
                    void ({
                        "ShadowModeContent.useEffect": async ()=>{
                            const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])({
                                "ShadowModeContent.useEffect": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser()
                            }["ShadowModeContent.useEffect"], {
                                maxMs: 4000,
                                stepMs: 50
                            });
                            if (!uid || uid === "anonymous") return;
                            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["appendShadowMedprepConversationMessages"])({
                                conversationId,
                                userId: uid,
                                session: latest
                            });
                            const shadowStore = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
                            var _shadowStore_sessionPhase, _ref, _latest_shadowInitialSnapshot, _ref1;
                            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["patchShadowMedprepConversationProgress"])({
                                conversationId,
                                userId: uid,
                                session: latest,
                                shadowProgressExtras: {
                                    sessionPhase: (_ref = (_shadowStore_sessionPhase = shadowStore.sessionPhase) !== null && _shadowStore_sessionPhase !== void 0 ? _shadowStore_sessionPhase : latest.shadowPhase) !== null && _ref !== void 0 ? _ref : "initial",
                                    initialSessionSnapshot: (_ref1 = (_latest_shadowInitialSnapshot = latest.shadowInitialSnapshot) !== null && _latest_shadowInitialSnapshot !== void 0 ? _latest_shadowInitialSnapshot : shadowStore.initialSessionData) !== null && _ref1 !== void 0 ? _ref1 : undefined,
                                    initialMessageCount: latest.shadowInitialMessageCount,
                                    soapNote: latest.shadowSoapNote,
                                    prescription: latest.shadowPrescription
                                }
                            });
                        }
                    })["ShadowModeContent.useEffect"]();
                }
            })["ShadowModeContent.useEffect"];
        }
    }["ShadowModeContent.useEffect"], []);
    // If the user logs in after the deep-link bootstrap ran without a hook user id, allow one more bootstrap
    // so `/api/conversations` can create the SHADOW row for resume.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            var _user_id;
            const cur = (_user_id = user === null || user === void 0 ? void 0 : user.id) !== null && _user_id !== void 0 ? _user_id : "";
            const prev = shadowHookUserIdForBootstrapRef.current;
            shadowHookUserIdForBootstrapRef.current = cur;
            if (prev !== "" || !cur) return;
            const caseId = typeof router.query.caseId === "string" ? router.query.caseId : undefined;
            if (caseId) bootstrapCaseIdRef.current = null;
        }
    }["ShadowModeContent.useEffect"], [
        user === null || user === void 0 ? void 0 : user.id,
        router.query.caseId
    ]);
    // Local state management for Shadow Mode context
    // New learning mode handlers
    const handleCaseSelect = async (caseId)=>{
        setIsLoading(true);
        setError(null);
        try {
            // Clear all shadow mode store data when starting a new case
            const { reset } = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
            reset();
            // No need to clear localStorage - reports are managed by shadow mode store
            let medicalCase;
            if (isAuthenticated && user) {
                // Try to get case from API if authenticated
                try {
                    const loaded = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$learning$2d$client$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["learningService"].getCaseById(caseId);
                    var _ref;
                    medicalCase = (_ref = loaded !== null && loaded !== void 0 ? loaded : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === caseId)) !== null && _ref !== void 0 ? _ref : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
                } catch (e) {
                    // Fallback to sample case
                    medicalCase = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === caseId) || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
                }
            } else {
                // Use sample case if not authenticated
                medicalCase = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === caseId) || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
            }
            setSelectedCase(medicalCase);
            const caseIdNorm = String(caseId).trim();
            // Create a new learning session
            const newSession = {
                id: "session-".concat(Date.now()),
                caseId: caseIdNorm,
                disease: medicalCase.disease,
                patientProfile: medicalCase.patientProfile,
                conversation: [],
                isComplete: false,
                lastSyncedMessageCount: 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
            if (uid && uid !== "anonymous") {
                const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["createShadowMedprepSession"])({
                    userId: uid,
                    caseId: caseIdNorm,
                    medicalCase: {
                        id: medicalCase.id,
                        disease: medicalCase.disease,
                        title: medicalCase.title,
                        specialty: medicalCase.specialty
                    }
                });
                if (created.ok) {
                    newSession.conversationId = created.conversationId;
                } else {
                    console.warn("[Shadow] Register MedPrep session failed:", created.status, created.message);
                    setError(created.status === 403 ? "Your plan does not allow saving this Shadow session, or MedPrep access was denied." : "Could not save session to the server: ".concat(created.message));
                }
            }
            setCurrentSession(newSession);
            setViewMode("learning");
            if (newSession.conversationId && router.isReady) {
                void router.replace({
                    pathname: router.pathname,
                    query: {
                        ...router.query,
                        caseId: caseIdNorm,
                        conversationId: newSession.conversationId
                    }
                }, undefined, {
                    shallow: true
                });
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load case");
        } finally{
            setIsLoading(false);
        }
    };
    const handleBackToSelection = ()=>{
        void router.push("/medprep-ai/shadow-cases");
    };
    const handleStartSimulation = async ()=>{
        if (!selectedCase || !currentSession) return;
        setIsStartingSimulation(true);
        try {
            // Start replay mode
            startReplayMode();
            // Generate the first state (Doctor Question)
            await generateReplayStates(selectedCase, currentSession);
            setShowReplayMode(true);
        } catch (error) {
            console.error("Error starting simulation:", error);
            setError("Failed to start simulation");
        } finally{
            setIsStartingSimulation(false);
        }
    };
    // Generate replay states function
    const generateReplayStates = async (caseData, session)=>{
        try {
            // State 1: Doctor Question + Doctor Thought + Differential Diagnosis
            const { question: doctorQuestion } = await fetch("/api/learning/doctor-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: caseData,
                    patientInfo: session.patientProfile,
                    reports: []
                })
            }).then((res)=>res.json());
            const { thought: doctorThought } = await fetch("/api/learning/doctor-thought", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: caseData,
                    patientInfo: session.patientProfile,
                    conversation: [],
                    instruction: "Generate exactly 2 lines of focused clinical reasoning that synthesizes all available patient data.",
                    reports: []
                })
            }).then((res)=>res.json());
            const { diagnosis: doctorDifferentialDiagnosis } = await fetch("/api/learning/differential-diagnosis", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: caseData,
                    doctorQuestion,
                    doctorThought,
                    reports: []
                })
            }).then((res)=>res.json());
            // Add State 1
            const state1 = {
                id: "state-1-".concat(Date.now()),
                stateNumber: 1,
                timestamp: new Date().toISOString(),
                type: 'doctor-turn',
                doctorQuestion,
                doctorThought,
                doctorDifferentialDiagnosis,
                reports: [],
                canGoBack: false,
                canGoForward: true
            };
            addReplayState(state1);
            // State 2: Patient Response + Post-Response Differential Diagnosis
            const { response: patientResponse } = await fetch("/api/learning/patient-response", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: doctorQuestion,
                    context: {
                        disease: caseData.disease,
                        symptoms: caseData.symptoms || [],
                        patientProfile: caseData.patientProfile || {}
                    },
                    currentCase: caseData
                })
            }).then((res)=>res.json());
            const { diagnosis: postResponseDifferentialDiagnosis } = await fetch("/api/learning/differential-diagnosis", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: caseData,
                    doctorQuestion,
                    doctorThought,
                    patientResponse,
                    reports: []
                })
            }).then((res)=>res.json());
            // Add State 2
            const state2 = {
                id: "state-2-".concat(Date.now()),
                stateNumber: 2,
                timestamp: new Date().toISOString(),
                type: 'patient-turn',
                patientResponse,
                postResponseDifferentialDiagnosis,
                reports: [],
                canGoBack: true,
                canGoForward: true
            };
            addReplayState(state2);
        // Continue with more states as needed...
        // For now, we'll generate a few more states to demonstrate the flow
        } catch (error) {
            console.error("Error generating replay states:", error);
            throw error;
        }
    };
    // Handle continuing with previous incomplete case
    const handleContinuePreviousCase = ()=>{
        if (incompleteCaseData.case && incompleteCaseData.session) {
            setSelectedCase(incompleteCaseData.case);
            setCurrentSession(incompleteCaseData.session);
            setViewMode("learning");
            // Set initialization flag to allow future auto-restoration
            setInitializationFlag();
        }
        setShowIncompleteCasePopup(false);
    };
    // Handle starting a new case
    const handleStartNewCase = ()=>{
        // Clear any existing incomplete case data
        clearShadowModeState();
        // Also clear shadow mode store data
        const { reset } = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
        reset();
        setShowIncompleteCasePopup(false);
        void router.push("/medprep-ai/shadow-cases");
    };
    const generateNurseReport = async (medicalCase)=>{
        setIsGeneratingNurseReport(true);
        try {
            const response = await fetch("/api/learning/nurse-report", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    medicalCase,
                    mode: "learning"
                })
            });
            if (!response.ok) {
                throw new Error("Failed to generate nurse report");
            }
            const reportData = await response.json();
            setNurseReportData(reportData);
        } catch (error) {
            console.error("Error generating nurse report:", error);
            setError(error instanceof Error ? error.message : "Failed to generate nurse report");
        } finally{
            setIsGeneratingNurseReport(false);
        }
    };
    // Handle proceeding to learning interface
    const handleProceedToLearning = async ()=>{
        if (!selectedCase) return;
        setIsLoading(true);
        try {
            var _selectedCase_patientProfile, _selectedCase_patientProfile1, _selectedCase_patientProfile2, _selectedCase_patientProfile3;
            // Generate nurse report if not already generated
            if (!nurseReportData) {
                await generateNurseReport(selectedCase);
            }
            // Create a new learning session with proper patient profile
            const caseIdNorm = String(selectedCase.id).trim();
            var _selectedCase_patientProfile_age, _selectedCase_patientProfile_gender, _selectedCase_patientProfile_occupation;
            const newSession = {
                id: "session-".concat(Date.now()),
                caseId: caseIdNorm,
                disease: selectedCase.disease,
                patientProfile: {
                    name: ((_selectedCase_patientProfile = selectedCase.patientProfile) === null || _selectedCase_patientProfile === void 0 ? void 0 : _selectedCase_patientProfile.name) || 'Patient',
                    age: (_selectedCase_patientProfile_age = (_selectedCase_patientProfile1 = selectedCase.patientProfile) === null || _selectedCase_patientProfile1 === void 0 ? void 0 : _selectedCase_patientProfile1.age) !== null && _selectedCase_patientProfile_age !== void 0 ? _selectedCase_patientProfile_age : 45,
                    gender: (_selectedCase_patientProfile_gender = (_selectedCase_patientProfile2 = selectedCase.patientProfile) === null || _selectedCase_patientProfile2 === void 0 ? void 0 : _selectedCase_patientProfile2.gender) !== null && _selectedCase_patientProfile_gender !== void 0 ? _selectedCase_patientProfile_gender : "Unknown",
                    occupation: (_selectedCase_patientProfile_occupation = (_selectedCase_patientProfile3 = selectedCase.patientProfile) === null || _selectedCase_patientProfile3 === void 0 ? void 0 : _selectedCase_patientProfile3.occupation) !== null && _selectedCase_patientProfile_occupation !== void 0 ? _selectedCase_patientProfile_occupation : "Unknown"
                },
                conversation: [],
                isComplete: false,
                lastSyncedMessageCount: 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
            const existingConvId = router.isReady ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["trimMedprepConversationIdQuery"])(router.query.conversationId) : "";
            if (existingConvId) {
                newSession.conversationId = existingConvId;
            } else if (uid && uid !== "anonymous") {
                const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["createShadowMedprepSession"])({
                    userId: uid,
                    caseId: caseIdNorm,
                    medicalCase: {
                        id: selectedCase.id,
                        disease: selectedCase.disease,
                        title: selectedCase.title,
                        specialty: selectedCase.specialty
                    },
                    isGeneratedCase: router.query.generated === "true"
                });
                if (created.ok) {
                    newSession.conversationId = created.conversationId;
                } else {
                    console.warn("[Shadow] Register MedPrep session failed:", created.status, created.message);
                    setError(created.status === 403 ? "Your plan does not allow saving this Shadow session, or MedPrep access was denied." : "Could not save session to the server: ".concat(created.message));
                }
            }
            setCurrentSession(newSession);
            setViewMode("learning");
            if (newSession.conversationId && router.isReady) {
                void router.replace({
                    pathname: router.pathname,
                    query: {
                        ...router.query,
                        caseId: caseIdNorm,
                        conversationId: newSession.conversationId
                    }
                }, undefined, {
                    shallow: true
                });
            }
        } catch (error) {
            console.error("Error proceeding to learning:", error);
            setError(error instanceof Error ? error.message : "Failed to proceed to learning");
        } finally{
            setIsLoading(false);
        }
    };
    var _user_id;
    // Deep-link: /shadow-play?caseId=… (and optional generated=true)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            if (!router.isReady) return;
            const caseId = typeof router.query.caseId === "string" ? router.query.caseId : undefined;
            if (!caseId) {
                bootstrapCaseIdRef.current = null;
                return;
            }
            const generated = router.query.generated === "true";
            const bootKey = "".concat(caseId, "|").concat(generated ? "g" : "n");
            if (bootstrapCaseIdRef.current === bootKey) return;
            const run = {
                "ShadowModeContent.useEffect.run": async ()=>{
                    setNurseReportData(null);
                    setError(null);
                    const resumeConv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["trimMedprepConversationIdQuery"])(router.query.conversationId);
                    if (resumeConv && caseId) {
                        const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])({
                            "ShadowModeContent.useEffect.run": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser()
                        }["ShadowModeContent.useEffect.run"]);
                        if (uid && uid !== "anonymous") {
                            const resolved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$play$2d$resume$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tryResumeShadowPlayFromUrl"])({
                                userId: uid,
                                caseId,
                                resumeConversationId: resumeConv,
                                resolveMedicalCase: {
                                    "ShadowModeContent.useEffect.run": async (id)=>{
                                        if (isAuthenticated && user) {
                                            try {
                                                const loaded = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$learning$2d$client$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["learningService"].getCaseById(id);
                                                var _ref;
                                                return (_ref = loaded !== null && loaded !== void 0 ? loaded : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find({
                                                    "ShadowModeContent.useEffect.run": (c)=>c.id === id
                                                }["ShadowModeContent.useEffect.run"])) !== null && _ref !== void 0 ? _ref : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
                                            } catch (e) {
                                                return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find({
                                                    "ShadowModeContent.useEffect.run": (c)=>c.id === id
                                                }["ShadowModeContent.useEffect.run"]) || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
                                            }
                                        }
                                        return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find({
                                            "ShadowModeContent.useEffect.run": (c)=>c.id === id
                                        }["ShadowModeContent.useEffect.run"]) || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"][0];
                                    }
                                }["ShadowModeContent.useEffect.run"]
                            });
                            if (resolved) {
                                latestSessionForMedprepSyncRef.current = resolved.session;
                                setSelectedCase(resolved.medicalCase);
                                setCurrentSession(resolved.session);
                                setViewMode("learning");
                                bootstrapCaseIdRef.current = bootKey;
                                return;
                            }
                        }
                    }
                    const { reset } = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
                    reset();
                    if (generated && "object" !== "undefined") {
                        try {
                            const raw = localStorage.getItem("generatedCase");
                            const parsed = raw ? JSON.parse(raw) : null;
                            if (parsed && String(parsed.id) === String(caseId)) {
                                setSelectedCase(parsed);
                                setViewMode("nurse-report");
                                const uid = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["waitForClinicalUserId"])({
                                    "ShadowModeContent.useEffect.run": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser()
                                }["ShadowModeContent.useEffect.run"]);
                                if (uid && uid !== "anonymous") {
                                    const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["createShadowMedprepSession"])({
                                        userId: uid,
                                        caseId,
                                        medicalCase: {
                                            id: parsed.id,
                                            disease: parsed.disease,
                                            title: parsed.title,
                                            specialty: parsed.specialty
                                        },
                                        isGeneratedCase: true
                                    });
                                    if (created.ok && router.isReady) {
                                        void router.replace({
                                            pathname: router.pathname,
                                            query: {
                                                ...router.query,
                                                caseId,
                                                conversationId: created.conversationId,
                                                generated: "true"
                                            }
                                        }, undefined, {
                                            shallow: true
                                        });
                                    } else if (!created.ok) {
                                        console.warn("[Shadow] MedPrep session create (nurse step) failed:", created.status, created.message);
                                        setError(created.status === 403 ? "Your plan does not allow saving this Shadow session, or MedPrep access was denied." : "Could not save session to the server: ".concat(created.message));
                                    }
                                }
                                bootstrapCaseIdRef.current = bootKey;
                                return;
                            }
                        } catch (e) {
                        // fall through to selected-case path
                        }
                    }
                    await handleCaseSelect(caseId);
                    bootstrapCaseIdRef.current = bootKey;
                }
            }["ShadowModeContent.useEffect.run"];
            void run();
        // handleCaseSelect is intentionally omitted from deps (stable enough for one-shot deep link).
        // eslint-disable-next-line react-hooks/exhaustive-deps -- bootstrap keyed by caseId + generated flag + auth hook
        }
    }["ShadowModeContent.useEffect"], [
        router.isReady,
        router.query.caseId,
        router.query.conversationId,
        router.query.generated,
        setSelectedCase,
        setViewMode,
        (_user_id = user === null || user === void 0 ? void 0 : user.id) !== null && _user_id !== void 0 ? _user_id : ""
    ]);
    // No case in URL: send users to shared case hub unless they need the incomplete-case prompt
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            if (!router.isReady) return;
            if (viewMode !== "landing") return;
            const caseId = typeof router.query.caseId === "string" ? router.query.caseId : undefined;
            if (caseId) return;
            if (hasIncompleteCase()) return;
            void router.replace("/medprep-ai/shadow-cases");
        }
    }["ShadowModeContent.useEffect"], [
        router,
        router.isReady,
        router.query.caseId,
        viewMode,
        hasIncompleteCase
    ]);
    // Check for incomplete cases on component mount AND auto-restore if coming from learning interface
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            const checkAndRestoreSession = {
                "ShadowModeContent.useEffect.checkAndRestoreSession": ()=>{
                    // Check if there's a session to restore (from "Study Case More" button)
                    if ("TURBOPACK compile-time truthy", 1) {
                        const storedCase = localStorage.getItem("shadow-mode-selected-case");
                        const storedSession = localStorage.getItem("shadow-mode-current-session");
                        // If we're on landing page but have stored case/session data, auto-restore it
                        if (viewMode === "landing" && storedCase && storedSession && !selectedCase && !currentSession) {
                            try {
                                const caseData = JSON.parse(storedCase);
                                const sessionData = JSON.parse(storedSession);
                                setSelectedCase(caseData);
                                setCurrentSession(sessionData);
                                setViewMode("learning");
                                return; // Exit early, don't show incomplete case popup
                            } catch (error) {
                                console.error("❌ [SHADOW MODE] Error restoring session:", error);
                            }
                        }
                    }
                    // Otherwise, check for incomplete cases and show popup
                    if (hasIncompleteCase() && viewMode === "landing") {
                        const incompleteData = getIncompleteCase();
                        setIncompleteCaseData(incompleteData);
                        setShowIncompleteCasePopup(true);
                    }
                }
            }["ShadowModeContent.useEffect.checkAndRestoreSession"];
            // Run check when component mounts or viewMode changes to landing
            if (viewMode === "landing" || !selectedCase && !currentSession) {
                checkAndRestoreSession();
            }
        }
    }["ShadowModeContent.useEffect"], [
        viewMode,
        hasIncompleteCase,
        getIncompleteCase,
        selectedCase,
        currentSession,
        setSelectedCase,
        setCurrentSession,
        setViewMode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShadowModeContent.useEffect": ()=>{
            const handleShowReplayMode = {
                "ShadowModeContent.useEffect.handleShowReplayMode": ()=>{
                    setShowReplayMode(true);
                }
            }["ShadowModeContent.useEffect.handleShowReplayMode"];
            window.addEventListener("showReplayMode", handleShowReplayMode);
            return ({
                "ShadowModeContent.useEffect": ()=>{
                    window.removeEventListener("showReplayMode", handleShowReplayMode);
                }
            })["ShadowModeContent.useEffect"];
        }
    }["ShadowModeContent.useEffect"], []);
    // Render replay mode if active
    if (showReplayMode && isReplayMode) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$replay$2d$mode$2d$interface$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
            onExitReplay: ()=>{
                setShowReplayMode(false);
                exitReplayMode();
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 897,
            columnNumber: 7
        }, this);
    }
    // Loading state (e.g. deep-linked case load) — before landing so we never flash the hub redirect UI
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: containerClass,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center h-64",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                            className: "h-8 w-8 animate-spin mx-auto mb-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 912,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground",
                            children: "Loading case..."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 913,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 911,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                lineNumber: 910,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 909,
            columnNumber: 7
        }, this);
    }
    // Render learning interface if case is selected
    if (viewMode === "learning" && selectedCase && currentSession) {
        var _currentSession_conversationId;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$enhanced$2d$learning$2d$interface$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["EnhancedLearningInterface"], {
                    session: currentSession,
                    onSessionUpdate: handleSessionUpdate,
                    onFinalizeShadowCase: handleFinalizeShadowCase,
                    medicalCase: selectedCase,
                    onShowReplay: ()=>setShowReplayMode(true)
                }, (_currentSession_conversationId = currentSession.conversationId) !== null && _currentSession_conversationId !== void 0 ? _currentSession_conversationId : currentSession.caseId, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 924,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$case$2d$completion$2d$popup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showIncompleteCasePopup,
                    onClose: ()=>setShowIncompleteCasePopup(false),
                    onContinueCase: handleContinuePreviousCase,
                    onStartNew: handleStartNewCase,
                    incompleteCase: incompleteCaseData.case,
                    incompleteSession: incompleteCaseData.session
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 933,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true);
    }
    // Landing only when an incomplete local session needs a decision; otherwise we redirect to /shadow-cases
    if (viewMode === "landing") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: containerClass,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "".concat(maxWidthClass, " flex min-h-[40vh] flex-col items-center justify-center space-y-6 text-center"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "h-10 w-10 animate-spin text-muted-foreground"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                        lineNumber: 953,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "max-w-md text-muted-foreground",
                        children: hasIncompleteCase() ? "You have a case in progress. Continue where you left off or start a new case from the hub." : "Opening case selection…"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                        lineNumber: 954,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$case$2d$completion$2d$popup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        isOpen: showIncompleteCasePopup,
                        onClose: ()=>setShowIncompleteCasePopup(false),
                        onContinueCase: handleContinuePreviousCase,
                        onStartNew: handleStartNewCase,
                        incompleteCase: incompleteCaseData.case,
                        incompleteSession: incompleteCaseData.session
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                        lineNumber: 959,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                lineNumber: 950,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 949,
            columnNumber: 7
        }, this);
    }
    // Render nurse report
    if (viewMode === "nurse-report" && selectedCase) {
        var _selectedCase_patientProfile, _selectedCase_patientProfile1, _selectedCase_patientProfile2, _selectedCase_symptoms;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: containerClass,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: maxWidthClass,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center space-y-4 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>void router.push("/medprep-ai/shadow-cases"),
                                className: "text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2",
                                children: "← Back to Options"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                lineNumber: 979,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-3xl font-bold text-foreground",
                                children: "Nurse Report"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                lineNumber: 986,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground",
                                children: "Review the nursing assessment before beginning your learning session."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                lineNumber: 987,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                        lineNumber: 978,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-4xl mx-auto",
                        children: isGeneratingNurseReport ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-xl p-8 border border-gray-200 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 996,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-semibold text-gray-900 mb-2",
                                    children: "Generating Nurse Report"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 997,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600",
                                    children: "Please wait while we prepare the nursing assessment..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 998,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 995,
                            columnNumber: 15
                        }, this) : nurseReportData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-xl p-6 border border-gray-200 space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-b pb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 mb-3",
                                            children: "Patient Information"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1004,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-4 text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Name:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1007,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: ((_selectedCase_patientProfile = selectedCase.patientProfile) === null || _selectedCase_patientProfile === void 0 ? void 0 : _selectedCase_patientProfile.name) || 'Patient'
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1008,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1006,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Age:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1011,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: ((_selectedCase_patientProfile1 = selectedCase.patientProfile) === null || _selectedCase_patientProfile1 === void 0 ? void 0 : _selectedCase_patientProfile1.age) || 'Not specified'
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1012,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1010,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Gender:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1015,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: ((_selectedCase_patientProfile2 = selectedCase.patientProfile) === null || _selectedCase_patientProfile2 === void 0 ? void 0 : _selectedCase_patientProfile2.gender) || 'Not specified'
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1016,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1014,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Chief Complaint:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1019,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: ((_selectedCase_symptoms = selectedCase.symptoms) === null || _selectedCase_symptoms === void 0 ? void 0 : _selectedCase_symptoms[0]) || 'Not specified'
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1020,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1018,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1005,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1003,
                                    columnNumber: 17
                                }, this),
                                nurseReportData.vitalSigns && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-b pb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 mb-3",
                                            children: "Vital Signs"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1028,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-4 text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Blood Pressure:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1031,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: nurseReportData.vitalSigns.bloodPressure
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1032,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1030,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Heart Rate:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1035,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: [
                                                                nurseReportData.vitalSigns.heartRate,
                                                                " bpm"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1036,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1034,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Temperature:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1039,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: nurseReportData.vitalSigns.temperature
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1040,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1038,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600",
                                                            children: "Respiratory Rate:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1043,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2 font-medium",
                                                            children: [
                                                                nurseReportData.vitalSigns.respiratoryRate,
                                                                " /min"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                            lineNumber: 1044,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1042,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1029,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1027,
                                    columnNumber: 19
                                }, this),
                                nurseReportData.clinicalNotes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-b pb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 mb-3",
                                            children: "Clinical Notes"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1053,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-700 leading-relaxed",
                                            children: nurseReportData.clinicalNotes
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1054,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1052,
                                    columnNumber: 19
                                }, this),
                                nurseReportData.initialAssessment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-b pb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 mb-3",
                                            children: "Initial Assessment"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1061,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-700 leading-relaxed",
                                            children: nurseReportData.initialAssessment
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1062,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1060,
                                    columnNumber: 19
                                }, this),
                                nurseReportData.practiceGuidelines && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 mb-3",
                                            children: "Learning Guidelines"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1069,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-700 leading-relaxed",
                                            children: nurseReportData.practiceGuidelines
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                            lineNumber: 1070,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1068,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-6",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleProceedToLearning,
                                        disabled: isLoading,
                                        className: "w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2",
                                        children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                                    lineNumber: 1083,
                                                    columnNumber: 25
                                                }, this),
                                                "Starting Learning Session..."
                                            ]
                                        }, void 0, true) : "Start Learning Session"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                        lineNumber: 1076,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1075,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1001,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-xl p-8 border border-gray-200 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl",
                                        children: "📋"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                        lineNumber: 1095,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1094,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-semibold text-gray-900 mb-2",
                                    children: "Ready to Generate Report"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1097,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600 mb-4",
                                    children: "Click the button below to generate the nursing assessment."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1098,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>generateNurseReport(selectedCase),
                                    disabled: isGeneratingNurseReport,
                                    className: "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors",
                                    children: "Generate Nurse Report"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                                    lineNumber: 1099,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1093,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                        lineNumber: 993,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                lineNumber: 976,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 975,
            columnNumber: 7
        }, this);
    }
    // Error state
    if (error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: containerClass,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center h-64",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            className: "h-8 w-8 text-destructive mx-auto mb-4"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1120,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-destructive mb-2",
                            children: "Error loading case"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1121,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground mb-4",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1122,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleBackToSelection,
                            variant: "outline",
                            children: "Back to Case Selection"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                            lineNumber: 1123,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 1119,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                lineNumber: 1118,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 1117,
            columnNumber: 7
        }, this);
    }
    // Transitional state (e.g. legacy viewMode values) while routing settles
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: containerClass,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-8 w-8 animate-spin text-muted-foreground"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 1136,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-muted-foreground",
                    children: "Preparing Shadow Mode…"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
                    lineNumber: 1137,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
            lineNumber: 1135,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx",
        lineNumber: 1134,
        columnNumber: 5
    }, this);
}
_s(ShadowModeContent, "QklYFNax0woH23L91Q613ONnIG0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowMedprepAuth$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowMedprepAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$useShadowModeState$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeState"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"]
    ];
});
_c = ShadowModeContent;
var _c;
__turbopack_context__.k.register(_c, "ShadowModeContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_medprep-ai_shadow_485a5601._.js.map