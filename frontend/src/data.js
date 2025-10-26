// This data can now be shared by all your pages!
export const initialHostelData = [
    {
        id: 1,
        name: "Travellers Inn By CAVE",
        address: "Churchgate, Mumbai",
        price: 43000,
        gender: "male",
        amenities: "gym wifi laundry ac power-backup",
        images: [
            // Sample video (using a placeholder video link)
            { type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=600&auto=format&fit=crop&q=60' },
            // Images
            { type: 'image', url: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=800&auto=format&fit=crop&q=60' },
            { type: 'image', url: 'https://media.istockphoto.com/id/889312846/photo/white-plain-bunk-bed-in-dormitory.webp?b=1&s=170667a&w=0&k=20&c=L_qgDbKg_FtcvxLUDUAyki-J_cMQn8TCuCPSdMQTME=' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800&auto=format&fit=crop' },
        ],
        roomType: '2-share',
        nearest: 'university',
        radius: 1,
        verified: true
    },
    {
        id: 2,
        name: "Bayside By CAVE Hostels",
        address: "Vile Parle West, Mumbai",
        price: 48000,
        gender: "female",
        amenities: "kitchen study-room tv security",
        images: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop' },
            { type: 'image', url: 'https://media.istockphoto.com/id/1253810426/photo/empty-room-for-a-cheap-hostel-with-bunk-beds.webp?b=1&s=170667a&w=0&k=20&c=eOL6GQkxW75fz3JM0aRLlGoDbYSERfe3wHrj0l9L4BI=' },
        ],
        roomType: '3-share',
        nearest: 'mall',
        radius: 3
    },
    {
        id: 3,
        name: "The Pearl",
        address: "Andheri, Mumbai",
        price: 39000,
        gender: "co-living",
        amenities: "laundry tv parking geaser",
        images: [
            { type: 'image', url: 'https://plus.unsplash.com/premium_photo-1680098057495-efa1413023f7?w=800&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop' },
        ],
        roomType: '1-share',
        nearest: 'hospital',
        radius: 2,
        verified: true
    },
    {
        id: 4,
        name: "Orchid By CAVE",
        address: "Malad, Mumbai",
        price: 41000,
        gender: "female",
        amenities: "study-room ac security wifi",
        images: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1709805619372-40de3f158e83?w=800&auto=format&fit=crop' },
        ],
        roomType: '4-share',
        nearest: 'park',
        radius: 5
    },
    {
        id: 5,
        name: "CAVE Campus",
        address: "Thane, Mumbai",
        price: 35000,
        gender: "co-living",
        amenities: "sports-clubs wifi washing-machine",
        images: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop' },
        ],
        roomType: '3-share',
        nearest: 'theater',
        radius: 4
    },
    {
        id: 6,
        name: "Aster A By CAVE",
        address: "Vile Parle West, Mumbai",
        price: 43000,
        gender: "male",
        amenities: "gym laundry ac tv",
        images: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1596276020587-8044fe049813?w=800&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop' },
        ],
        roomType: '2-share',
        nearest: 'gym',
        radius: 1,
        verified: true
    }
];