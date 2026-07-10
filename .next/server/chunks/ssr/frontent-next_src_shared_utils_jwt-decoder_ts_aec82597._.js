module.exports = [
"[project]/frontent-next/src/shared/utils/jwt-decoder.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Decode JWT token without verification (client-side only)
 * Note: This does NOT verify the token signature - that's done by the backend
 */ __turbopack_context__.s([
    "decodeJWT",
    ()=>decodeJWT
]);
function decodeJWT(token) {
    try {
        const base64Url = token.split('.')[1];
        if (!base64Url) {
            return null;
        }
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map((c)=>'%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error decoding JWT:', error);
        return null;
    }
}
}),
];

//# sourceMappingURL=frontent-next_src_shared_utils_jwt-decoder_ts_aec82597._.js.map