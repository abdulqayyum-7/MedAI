(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/data/mockData.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Mock data for development and testing
__turbopack_context__.s([
    "MOCK_ALERTS",
    ()=>MOCK_ALERTS,
    "MOCK_CHAT_ROOMS",
    ()=>MOCK_CHAT_ROOMS,
    "MOCK_MESSAGES",
    ()=>MOCK_MESSAGES,
    "MOCK_NOTIFICATIONS",
    ()=>MOCK_NOTIFICATIONS,
    "MOCK_PAYMENT_METHODS",
    ()=>MOCK_PAYMENT_METHODS,
    "MOCK_STATS",
    ()=>MOCK_STATS,
    "MOCK_USERS",
    ()=>MOCK_USERS,
    "getMockUser",
    ()=>getMockUser,
    "validateMockCredentials",
    ()=>validateMockCredentials
]);
// import { LocationData } from "../app/types/location";
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/car.js [client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
;
const MOCK_USERS = {
    "student@clinicallab.test": {
        password: "password123",
        user: {
            id: "1",
            email: "student@clinicallab.test",
            name: "Alex Student",
            firstName: "Alex",
            lastName: "Student",
            roles: [
                "STUDENT"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "faculty@clinicallab.test": {
        password: "password123",
        user: {
            id: "2",
            email: "faculty@clinicallab.test",
            name: "Faculty Member",
            firstName: "Faculty",
            lastName: "Member",
            roles: [
                "FACULTY"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "admin@clinicallab.test": {
        password: "password123",
        user: {
            id: "3",
            email: "admin@clinicallab.test",
            name: "Org Admin",
            firstName: "Org",
            lastName: "Admin",
            roles: [
                "ADMIN"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "superadmin@clinicallab.test": {
        password: "password123",
        user: {
            id: "4",
            email: "superadmin@clinicallab.test",
            name: "Super Admin",
            firstName: "Super",
            lastName: "Admin",
            roles: [
                "SUPERADMIN"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "institution@clinicallab.test": {
        password: "password123",
        user: {
            id: "5",
            email: "institution@clinicallab.test",
            name: "Institution Manager",
            firstName: "Institution",
            lastName: "Manager",
            roles: [
                "INSTITUTION_MANAGER"
            ],
            avatar: undefined,
            isActive: true
        }
    }
};
const MOCK_STATS = [
    {
        id: "active-rides",
        label: "Active Rides",
        value: 127,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"],
        color: "text-blue-600",
        bgColor: "bg-white",
        textColor: "text-gray-900"
    },
    {
        id: "pending-requests",
        label: "Pending Requests",
        value: 8,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
        color: "text-red-600",
        bgColor: "bg-white",
        textColor: "text-red-600"
    },
    {
        id: "todays-earnings",
        label: "Today's Earnings",
        value: "$1,234",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
        color: "text-green-600",
        bgColor: "bg-white",
        textColor: "text-green-600"
    },
    {
        id: "online-drivers",
        label: "Online Drivers",
        value: 45,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        color: "text-purple-600",
        bgColor: "bg-white",
        textColor: "text-purple-600"
    }
];
const MOCK_ALERTS = [
    {
        id: "1",
        passenger: "John Smith",
        type: "Ride Issue",
        message: "Driver reported passenger issue",
        time: "10 minutes ago",
        severity: "high"
    },
    {
        id: "2",
        passenger: "Sarah Wilson",
        type: "Payment Failed",
        message: "Payment method declined",
        time: "30 minutes ago",
        severity: "medium"
    },
    {
        id: "3",
        passenger: "Robert Davis",
        type: "Vehicle Issue",
        message: "Driver reported vehicle problem",
        time: "1 hour ago",
        severity: "low"
    }
];
const getMockUser = (email)=>{
    const mockUserData = MOCK_USERS[email];
    return mockUserData ? mockUserData.user : null;
};
const MOCK_CHAT_ROOMS = [
    {
        id: "1",
        type: "RIDE",
        participants: [
            "1",
            "2"
        ],
        rideId: "1",
        title: "Ride to Airport",
        unreadCount: 2,
        isActive: true,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        updatedAt: new Date(Date.now() - 300000).toISOString(),
        lastMessage: {
            id: "msg6",
            chatRoomId: "1",
            senderId: "2",
            type: "LOCATION",
            content: "Current location",
            metadata: {
                location: {
                    latitude: 37.7749,
                    longitude: -122.4194,
                    address: "123 Market St, San Francisco, CA 94102"
                }
            },
            isRead: false,
            createdAt: new Date(Date.now() - 30000).toISOString(),
            updatedAt: new Date(Date.now() - 30000).toISOString(),
            sender: {
                id: "2",
                firstName: "Faculty",
                lastName: "Member",
                email: "faculty@clinicallab.test",
                phone: "+10000000003",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    },
    {
        id: "2",
        type: "SUPPORT",
        participants: [
            "1",
            "2"
        ],
        title: "Payment Issue Support",
        unreadCount: 0,
        isActive: true,
        createdAt: new Date(Date.now() - 7200000).toISOString(),
        updatedAt: new Date(Date.now() - 1800000).toISOString(),
        lastMessage: {
            id: "msg2",
            chatRoomId: "2",
            senderId: "2",
            type: "TEXT",
            content: "Your payment has been processed successfully",
            isRead: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString(),
            sender: {
                id: "2",
                firstName: "Faculty",
                lastName: "Member",
                email: "faculty@clinicallab.test",
                phone: "+10000000003",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    },
    {
        id: "3",
        type: "GENERAL",
        participants: [
            "1",
            "3"
        ],
        title: "General Inquiry",
        unreadCount: 1,
        isActive: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 600000).toISOString(),
        lastMessage: {
            id: "msg7",
            chatRoomId: "3",
            senderId: "3",
            type: "FILE",
            content: "https://example.com/receipt.pdf",
            metadata: {
                fileName: "course_outline.pdf",
                fileSize: 245760
            },
            isRead: true,
            createdAt: new Date(Date.now() - 900000).toISOString(),
            updatedAt: new Date(Date.now() - 900000).toISOString(),
            sender: {
                id: "3",
                firstName: "Org",
                lastName: "Admin",
                email: "admin@clinicallab.test",
                phone: "+10000000002",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    }
];
const MOCK_MESSAGES = [
    {
        id: "msg1",
        chatRoomId: "1",
        senderId: "2",
        type: "TEXT",
        content: "I'm 5 minutes away from your pickup location",
        isRead: false,
        createdAt: new Date(Date.now() - 300000).toISOString(),
        updatedAt: new Date(Date.now() - 300000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg2",
        chatRoomId: "1",
        senderId: "1",
        type: "TEXT",
        content: "Perfect, I'll be waiting outside the main entrance",
        isRead: true,
        createdAt: new Date(Date.now() - 240000).toISOString(),
        updatedAt: new Date(Date.now() - 240000).toISOString(),
        sender: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg3",
        chatRoomId: "1",
        senderId: "2",
        type: "TEXT",
        content: "I've arrived! Look for the blue Toyota Camry",
        isRead: false,
        createdAt: new Date(Date.now() - 120000).toISOString(),
        updatedAt: new Date(Date.now() - 120000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg4",
        chatRoomId: "2",
        senderId: "2",
        type: "TEXT",
        content: "Your payment has been processed successfully",
        isRead: true,
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        updatedAt: new Date(Date.now() - 1800000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg5",
        chatRoomId: "1",
        senderId: "2",
        type: "IMAGE",
        content: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
        metadata: {
            fileName: "car_photo.jpg"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 60000).toISOString(),
        updatedAt: new Date(Date.now() - 60000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    }
];
const MOCK_NOTIFICATIONS = [
    {
        id: "1",
        userId: "1",
        type: "RIDE_UPDATE",
        title: "Session reminder",
        message: "Your study group session starts in 5 minutes",
        data: {
            sessionId: "1"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 300000).toISOString(),
        user: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "2",
        userId: "1",
        type: "PAYMENT_SUCCESS",
        title: "Payment Successful",
        message: "Your payment of $25.50 has been processed",
        data: {
            amount: 25.5,
            orderId: "1"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        user: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    }
];
const MOCK_PAYMENT_METHODS = [
    {
        id: "pm_1",
        userId: "user_1",
        type: "CARD",
        provider: "Visa",
        providerId: "vis_123456789",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "4242",
            brand: "Visa",
            expiryMonth: 12,
            expiryYear: 2025,
            holderName: "Alex Student"
        },
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
        id: "pm_2",
        userId: "user_1",
        type: "CARD",
        provider: "Mastercard",
        providerId: "mc_987654321",
        isDefault: false,
        isActive: true,
        metadata: {
            last4: "5555",
            brand: "Mastercard",
            expiryMonth: 8,
            expiryYear: 2026,
            holderName: "Alex Student"
        },
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        updatedAt: new Date(Date.now() - 172800000).toISOString()
    },
    {
        id: "pm_3",
        userId: "user_1",
        type: "WALLET",
        provider: "PayPal",
        providerId: "pp_456789123",
        isDefault: false,
        isActive: true,
        metadata: {
            holderName: "student@clinicallab.test"
        },
        createdAt: new Date(Date.now() - 259200000).toISOString(),
        updatedAt: new Date(Date.now() - 259200000).toISOString()
    },
    {
        id: "pm_4",
        userId: "user_2",
        type: "CARD",
        provider: "American Express",
        providerId: "amex_111222333",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "1234",
            brand: "American Express",
            expiryMonth: 6,
            expiryYear: 2027,
            holderName: "Sarah Johnson"
        },
        createdAt: new Date(Date.now() - 345600000).toISOString(),
        updatedAt: new Date(Date.now() - 345600000).toISOString()
    },
    {
        id: "pm_5",
        userId: "user_3",
        type: "BANK_TRANSFER",
        provider: "Chase Bank",
        providerId: "chase_444555666",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "7890",
            bankName: "Chase Bank",
            accountType: "Checking",
            holderName: "Mike Wilson"
        },
        createdAt: new Date(Date.now() - 432000000).toISOString(),
        updatedAt: new Date(Date.now() - 432000000).toISOString()
    }
];
const validateMockCredentials = (email, password)=>{
    const mockUserData = MOCK_USERS[email];
    return mockUserData ? mockUserData.password === password : false;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_data_mockData_ts_b949822d._.js.map