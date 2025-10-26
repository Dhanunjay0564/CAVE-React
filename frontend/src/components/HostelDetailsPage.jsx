import React, { useState, useEffect, useRef } from 'react'; // <-- Add useRef here
import { initialHostelData } from '../data.js'; // Use ../ to go up one folder

// --- Helper Icons (Remain unchanged) ---
const VerifiedIcon = () => (
    <div title="CAVE Verified">
        <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    </div>
);

const AmenityIcon = ({ name }) => {
    let iconPath;
    switch (name) {
        // ... (all your amenity icon cases remain unchanged) ...
        case 'wifi':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M8.28 9.005a5 5 0 100 6m-4.242-3h.01M3 12a9 9 0 0118 0m-4.243 4.243h.01M19.757 12h.01M16.97 9.005a5 5 0 010 6" />;
            break;
        case 'ac':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M22 11.08V12a10 10 0 11-5.93-9.14" />;
            break;
        case 'laundry':
        case 'washing-machine':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M3 2v2h18V2M5 6v14h14V6M9 12h6" />;
            break;
        case 'tv':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />;
            break;
        case 'parking':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 16a6 6 0 110-12h-3v2h3a4 4 0 110 8h-3v2h3z" />;
            break;
        case 'geaser':
        case 'geyser':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 4.5l-2.5 5h5l-2.5-5zm9 0l-2.5 5h5l-2.5-5zm-4.5 9v2M12 4.5v2m0 9v-2m-4.5 0h9" />;
            break;
        case 'gym':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h2m12 0h2M7 7h2m8 0h2M5 10a7 7 0 0014 0H5zM8 10v4m8-4v4" />;
            break;
        case 'security':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-3z" />;
            break;
        case 'power-backup':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M9 20h6v2H9v-2zm-4-2h14V4H5v14zm2-2V6h10v10H7z" />;
            break;
        case 'kitchen':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-2m0 0V3m0 16a2 2 0 01-2-2v-4a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4z" />;
            break;
        case 'study-room':
            iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278C12 6.25278 10.8333 4 8 4C4.16667 4 2 6.25278 2 9.35556C2 14.0306 8 19 12 21C16 19 22 14.0306 22 9.35556C22 6.25278 19.8333 4 17 4C14.1667 4 13 6.25278 13 6.25278" />;
            break;
        case 'sports-clubs':
             iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12h-1a6 6 0 01-5-9.36V7.1a6 6 0 016-1.1zm1 2h-2v6h2V8z" />;
            break;
        default:
            return null;
    }

    return (
        <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
            {iconPath}
        </svg>
    );
};

// --- Navbar (Updated with Search Bar) ---
const Navbar = () => {
    // ... (Navbar component remains unchanged) ...
     return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm h-16 flex items-center justify-between px-8 gap-6">
            <div className="flex items-center gap-8">
                <div className="flex-shrink-0 text-3xl font-bold text-gray-800">CAVE</div>
                <div className="w-96">
                    <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm bg-white">
                        <input type="text" placeholder="Enter University or City..." className="w-full border-none focus:ring-0 text-sm bg-transparent" />
                        <button className="bg-orange-600 text-white rounded-full p-2 hover:bg-orange-700 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                <button className="px-4 py-2 rounded-md font-semibold text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors">Login</button>
                <button className="px-4 py-2 rounded-md bg-orange-600 font-semibold text-white hover:bg-orange-700 transition-colors">Register</button>
            </div>
        </nav>
    );
};

// --- Helper Components: PlayIcon, HostelMediaDisplay (Remain unchanged) ---
const PlayIcon = () => (
    // ... (PlayIcon component remains unchanged) ...
     <svg className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 text-white/80" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const HostelMediaDisplay = ({ media }) => {
    // ... (HostelMediaDisplay component remains unchanged) ...
      if (!media) return null;

    if (media.type === 'video') {
        return (
            <video
                key={media.url} // Key ensures video reloads on change
                className="w-full h-full object-cover"
                controls
                autoPlay
                muted // Good practice for autoplay
                loop
            >
                <source src={media.url} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        );
    }

    // Default to image
    return (
        <img
            key={media.url}
            src={media.url}
            alt="Hostel view"
            className="w-full h-full object-cover"
        />
    );
};

// --- Main Details Page Component ---
const HostelDetailsPage = () => {
    const [hostel, setHostel] = useState(null);
    const [activeTab, setActiveTab] = useState('amenities');
    const [activeMedia, setActiveMedia] = useState(null);
    const hotspotListRef = useRef(null); // Ref to get hotspot list height

    useEffect(() => {
        // ... (useEffect remains unchanged) ...
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');

        if (id) {
            const foundHostel = initialHostelData.find(h => h.id.toString() === id);
            setHostel(foundHostel);

            if (foundHostel) {
                document.title = `${foundHostel.name} - CAVE`;
                if (foundHostel.images && foundHostel.images.length > 0) {
                    setActiveMedia(foundHostel.images[0]);
                }
            } else {
                document.title = "Hostel Not Found - CAVE";
            }
        }
    }, []);

    const formatAmenityName = (name) => {
        // ... (formatAmenityName remains unchanged) ...
        return name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    const getTabClass = (tabName) => {
        // ... (getTabClass remains unchanged) ...
        return `py-3 px-6 font-semibold rounded-lg transition-colors ${
            activeTab === tabName
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-600 hover:bg-gray-100'
        }`;
    };

    // Calculate map height based on hotspot list
    const [mapHeight, setMapHeight] = useState('20rem'); // Default height (h-80)
    useEffect(() => {
        if (activeTab === 'hotspots' && hotspotListRef.current) {
            // Set map height to match the list height, but max out at a reasonable value
            const listHeight = hotspotListRef.current.offsetHeight;
            setMapHeight(`${Math.max(listHeight, 200)}px`); // Ensure a minimum height
        }
    }, [activeTab, hostel]); // Rerun when tab changes or hostel data loads


    if (!hostel) {
        // ... (Loading state remains unchanged) ...
        return (
            <div className="bg-gray-50 min-h-screen">
                <Navbar />
                <main className="max-w-4xl mx-auto px-4 py-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-800">
                        {hostel === undefined ? "Hostel Not Found" : "Loading Hostel..."}
                    </h1>
                    {hostel === undefined && <p className="text-gray-600 mt-2">The hostel you are looking for does not exist.</p>}
                </main>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Navbar />
            {/* Main container width increased */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Image Gallery */}
                <div className="flex gap-2 h-96">
                    {/* Main Display Area */}
                    <div className="w-3/4 h-full rounded-l-xl overflow-hidden shadow-lg bg-black">
                        <HostelMediaDisplay media={activeMedia} />
                    </div>
                    {/* Thumbnail Scroller */}
                    <div className="w-1/4 h-full overflow-y-auto flex flex-col gap-2">
                        {hostel.images.map((media, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveMedia(media)}
                                className={`relative w-full h-24 flex-shrink-0 rounded-r-lg overflow-hidden focus:outline-none focus:ring-4 focus:ring-orange-500 ${
                                    activeMedia?.url === media.url ? 'ring-4 ring-orange-600' : 'ring-opacity-50'
                                }`}
                            >
                                <img
                                    src={media.type === 'image' ? media.url : media.thumbnailUrl}
                                    alt={`Thumbnail ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                                {media.type === 'video' && (
                                    <>
                                        <div className="absolute inset-0 bg-black/30"></div>
                                        <PlayIcon />
                                    </>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* --- START: New Layout Below Gallery --- */}
                <div className="flex flex-col md:flex-row gap-8 mt-6">

                    {/* Left Column: Details, Tabs */}
                    <div className="w-full md:w-[60%] lg:w-[65%]"> {/* Adjusted width */}
                        
                        {/* Top Section: Details (including Gender/Share) + Price/Enquire */}
                        <div className="flex flex-wrap items-start justify-between gap-4"> {/* Use flex-wrap */}
                            {/* Location Details */}
                            <div className="flex-1 min-w-[300px]"> {/* Allow shrinking */}
                                <div className="flex items-center gap-2">
                                    <h1 className="text-3xl font-bold text-gray-900">{hostel.name}</h1>
                                    {hostel.verified && <VerifiedIcon />}
                                </div>
                                <p className="text-lg text-gray-600 mt-1">{hostel.address}</p>
                                <div className="flex gap-4 text-gray-700 mt-4">
                                    <span className="capitalize bg-gray-100 px-3 py-1 rounded-full font-medium">{hostel.gender}</span>
                                    <span className="bg-gray-100 px-3 py-1 rounded-full font-medium">{hostel.roomType.replace('-', ' ')}</span>
                                </div>
                            </div>
                            {/* Price & Enquire Block (Narrower, Taller) */}
                            <div className="bg-white p-4 rounded-xl shadow border text-left min-w-[200px] w-full sm:w-auto self-start flex flex-col"> {/* Adjusted width/alignment */}
                                <p className="text-base font-semibold text-gray-800 mb-2">
                                    <span className="text-sm text-gray-600 font-normal mr-1">From</span>
                                    ₹{hostel.price.toLocaleString('en-IN')}
                                    <span className="text-xs font-normal text-gray-600">/month</span>
                                </p>
                                <button className="mt-auto w-full bg-orange-600 text-white rounded-lg py-2 px-4 font-semibold text-sm cursor-pointer transition-colors duration-300 hover:bg-orange-700"> {/* mt-auto pushes button down */}
                                    Enquire Now
                                </button>
                            </div>
                        </div>

                        {/* Divider Line (Reduced margin) */}
                        <hr className="my-4 border-gray-200" />

                        {/* Tabs Section (Reduced top margin) */}
                        <div>
                            <div className="flex gap-4 border-b border-gray-200">
                                <button
                                    className={getTabClass('amenities')}
                                    onClick={() => setActiveTab('amenities')}
                                >
                                    Amenities
                                </button>
                                <button
                                    className={getTabClass('hotspots')}
                                    onClick={() => setActiveTab('hotspots')}
                                >
                                    Hotspots
                                </button>
                            </div>

                            {/* Tab content padding reduced */}
                            <div className="pt-6 pb-2"> 
                                {activeTab === 'amenities' && (
                                    <div>
                                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Amenities</h2>
                                        <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                                            {hostel.amenities.split(' ').concat(['food', 'housekeeping', 'elevator']).map(amenity => (
                                                <div key={amenity} className="flex items-center gap-4 text-lg text-gray-700">
                                                    <AmenityIcon name={amenity} />
                                                    <span>{formatAmenityName(amenity)}</span>
                                                </div>
                                            ))}
                                            <div className="flex items-center gap-4 text-lg text-gray-700"><AmenityIcon name="food" /><span>Food Included</span></div>
                                            <div className="flex items-center gap-4 text-lg text-gray-700"><AmenityIcon name="housekeeping" /><span>Housekeeping</span></div>
                                        </div>
                                    </div>
                                )}
                                {activeTab === 'hotspots' && (
                                    <div>
                                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Nearby Hotspots</h2>
                                        {/* Hotspot list and map side-by-side */}
                                        <div className="flex flex-col md:flex-row gap-8">
                                            {/* List with ref */}
                                            <div className="w-full md:w-1/2" ref={hotspotListRef}>
                                                <ul className="list-disc list-inside text-lg text-gray-700 space-y-3">
                                                    <li>University (1.5 km)</li>
                                                    <li>Main Train Station (3 km)</li>
                                                    <li>City Mall (800 m)</li>
                                                    <li>Tech Park (2.2 km)</li>
                                                    <li>Hospital (1 km)</li>
                                                    <li>Metro Station (500 m)</li>
                                                    <li>Popular Cafe (300 m)</li>
                                                    <li>Local Market (600 m)</li> {/* Added more */}
                                                </ul>
                                            </div>
                                            {/* Map using dynamic height */}
                                            <div 
                                                className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-md border" 
                                                style={{ height: mapHeight }} // Apply dynamic height
                                            >
                                                <iframe
                                                    title="Hostel Location Map"
                                                    className="w-full h-full border-0"
                                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(hostel.address)}&output=embed&z=15`}
                                                    allowFullScreen=""
                                                    loading="lazy"
                                                    referrerPolicy="no-referrer-when-downgrade"
                                                ></iframe>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {activeTab === 'plan' && (
                                     <div>
                                        {/* Content still here if Plan button clicked */}
                                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Plan</h2>
                                        <p className="text-lg text-gray-700">This is where you can show the plan details, room selection, and date pickers.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Plan & Instructions */}
                    <div className="w-full md:w-[40%] lg:w-[35%]"> {/* Adjusted width */}
                        <div className="bg-white p-6 rounded-xl shadow-lg border sticky top-24">
                            <button
                                className={`w-full py-3 px-6 font-bold text-lg rounded-lg transition-colors border-2 ${
                                    activeTab === 'plan'
                                        ? 'bg-orange-600 text-white border-orange-600' // Keep active style
                                        : 'bg-orange-500 text-white border-orange-500 hover:bg-orange-600'
                                }`}
                                onClick={() => setActiveTab('plan')} // Still controls the tab content visibility
                            >
                                Plan Your Stay
                            </button>
                            <div className="text-sm text-gray-600 mt-4 pt-4 border-t border-gray-100">
                                <p className="font-semibold mb-2">How to Plan:</p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>Click 'Plan Your Stay' to view options.</li>
                                    <li>Select your preferred room type (e.g., 2-share, 3-share).</li>
                                    <li>Use the calendar to choose check-in and check-out dates.</li>
                                    <li>Any additional services or meal plans can be added here.</li>
                                    <li>The final price for your selected duration will be displayed.</li>
                                    <li>Review your choices before proceeding.</li>
                                    <li>Click 'Book Now' (when available) if you are satisfied.</li>
                                </ul>
                            </div>
                        </div>
                        {/* Map was moved from here */}
                    </div>

                </div>
                {/* --- END: New Layout Below Gallery --- */}

            </main>
        </div>
    );
};

export default HostelDetailsPage;