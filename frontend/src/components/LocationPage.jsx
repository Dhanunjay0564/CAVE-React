import React, { useState, useEffect, useMemo, useRef } from 'react';
import { initialHostelData } from '../data.js'; // Use ../ to go up one folder

// --- Helper Icons (used in dropdowns) ---
const ChevronDownIcon = () => (
    <svg className="w-4 h-4 ml-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
);
const XIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
);

// --- Navbar Component (Updated) ---
const Navbar = () => {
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



// --- Reusable Dropdown Filter Component ---
const DropdownFilter = ({ title, options, selected, onSelect, renderLabel, multiSelect = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    let displayLabel = title;
    let isSelected = multiSelect ? selected?.length > 0 : selected !== null;
    if (isSelected) {
        displayLabel = renderLabel(selected);
    }

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <button type="button" onClick={() => setIsOpen(!isOpen)} className={`inline-flex items-center justify-center w-full rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none ${isSelected ? 'border-orange-600 text-orange-600 font-semibold' : ''}`}>
                {displayLabel}
                <ChevronDownIcon />
            </button>
            {isOpen && (
                <div className="origin-top-left absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                    <div className="py-1 max-h-60 overflow-y-auto">
                        {options.map(option => (
                            <div key={option.value} className="px-4 py-2">
                                {multiSelect ? (
                                    <label className="flex items-center space-x-3 cursor-pointer">
                                        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500" checked={selected.includes(option.value)} onChange={() => onSelect(option.value)} />
                                        <span className="text-gray-700 capitalize">{option.label}</span>
                                    </label>
                                ) : (
                                    <a href="#" onClick={(e) => { e.preventDefault(); onSelect(option.value); setIsOpen(false); }} className={`block -mx-4 -my-2 px-4 py-2 text-sm capitalize ${selected === option.value ? 'bg-orange-100 text-orange-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                                        {option.label}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

// --- Dynamic Amenity Icon Component ---
const AmenityIcon = ({ name }) => {
    let iconPath;
    switch (name) {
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
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
            {iconPath}
        </svg>
    );
};

// --- New Verified Icon ---
const VerifiedIcon = () => (
    <div title="CAVE Verified">
        <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    </div>
);

// --- Helper Icons for Slider ---
const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);
const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);

// --- Sub-components ---
const CardImageSlider = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => { if (images.length <= 1) return; const i = setInterval(() => setCurrentIndex(p => (p + 1) % images.length), 4000); return () => clearInterval(i); }, [images.length]);
    const goTo = (e, i) => { e.stopPropagation(); setCurrentIndex(i); };
    return (
        <div className="w-[260px] flex-shrink-0 relative overflow-hidden">
            <div className="flex h-full transition-transform duration-500" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {images.map((img, i) => <img key={i} src={img} alt="" className="w-full h-full object-cover flex-shrink-0" />)}
            </div>
            {images.length > 1 && <>
                <button onClick={(e) => goTo(e, (currentIndex - 1 + images.length) % images.length)} className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/25 backdrop-blur-sm text-white rounded-full w-8 h-8 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-600">
                    <ChevronLeftIcon />
                </button>
                <button onClick={(e) => goTo(e, (currentIndex + 1) % images.length)} className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/25 backdrop-blur-sm text-white rounded-full w-8 h-8 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-600">
                    <ChevronRightIcon />
                </button>
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">{images.map((_, i) => <span key={i} className={`w-2 h-2 rounded-full transition-colors ${currentIndex === i ? 'bg-white/90' : 'bg-white/50'}`}></span>)}</div>
            </>}
        </div>
    );
};

// --- HostelCard Component (Updated for Navigation) ---
const HostelCard = ({ hostel }) => {
    const formatAmenityName = (name) => {
        return name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    // 1. This function handles the navigation
    const handleCardClick = () => {
        // Opens a new tab pointing to a details page.
        // We pass the hostel's ID as a URL query parameter.
        window.open(`/hostel-details?id=${hostel.id}`, '_blank');
    };

    // 2. This function stops the click from "bubbling up" to the card
    const handleEnquireClick = (e) => {
        e.stopPropagation();
        // Add your enquire logic here, e.g., show a modal
        console.log("Enquire button clicked for hostel:", hostel.id);
    };

    return (
        // 3. Added onClick and cursor-pointer to the main card div
        <div 
            onClick={handleCardClick} 
            className="group flex bg-white border border-gray-200 rounded-xl overflow-hidden transition-shadow duration-300 h-[210px] hover:shadow-lg cursor-pointer"
        >
            <CardImageSlider images={hostel.images} />
            <div className="p-5 flex-grow flex flex-col overflow-hidden">
                <h3 className="text-xl font-bold truncate text-gray-800">{hostel.name}</h3>
                <p className="text-sm text-gray-500 mb-2 truncate">{hostel.address}</p>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {hostel.amenities.split(' ').map(amenity => (
                        <div key={amenity} className="flex items-center gap-1.5 text-xs text-gray-600">
                            <AmenityIcon name={amenity} />
                            <span>{formatAmenityName(amenity)}</span>
                        </div>
                    ))}
                </div>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600 mt-auto">
                    <span className="capitalize bg-gray-100 px-2 py-1 rounded-md">{hostel.gender}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded-md">{hostel.roomType.replace('-', ' ')}</span>
                </div>
            </div>
            <div className="p-5 border-l border-gray-200 flex flex-col items-end flex-shrink-0 text-right">
                <div className="flex items-center gap-2">
                    <div className="text-base font-bold text-gray-800">4.8 ★★★★★</div>
                    {hostel.verified && <VerifiedIcon />}
                </div>
                <p className="text-sm text-gray-500 mt-1">From <strong className="text-lg font-bold text-gray-900">₹{hostel.price.toLocaleString('en-IN')}</strong>/month</p>
                
                {/* 4. Added onClick with stopPropagation to the button */}
                <button 
                    onClick={handleEnquireClick} 
                    className="mt-auto bg-orange-600 text-white rounded-lg py-2 px-6 font-bold cursor-pointer transition-colors duration-300 hover:bg-orange-700 relative z-10"
                >
                    Enquire
                </button>
            </div>
        </div>
    );
};

// --- Main Page Component ---
const LocationDetailsPage = () => {
    const [cityName, setCityName] = useState('');
    const [filters, setFilters] = useState({ gender: null, budget: 100000, roomType: null, nearest: [], services: [], radius: 10 });

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const city = urlParams.get('city');
        if (city) {
            const decodedCity = decodeURIComponent(city);
            setCityName(decodedCity);
            document.title = `Hostels in ${decodedCity} - CAVE`;
        }
    }, []);

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => {
            if (['services', 'nearest'].includes(filterName)) {
                const newValues = prev[filterName].includes(value) ? prev[filterName].filter(v => v !== value) : [...prev[filterName], value];
                return { ...prev, [filterName]: newValues };
            }
            const currentValue = prev[filterName];
            return { ...prev, [filterName]: currentValue === value ? null : value };
        });
    };
    
    const handleRangeChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: parseInt(value) }));
    };

    const clearFilters = (e) => {
        e.preventDefault();
        setFilters({ gender: null, budget: 100000, roomType: null, nearest: [], services: [], radius: 10 });
    };

    const filteredHostels = useMemo(() => {
        return initialHostelData.filter(hostel => {
            if (filters.gender && hostel.gender !== filters.gender) return false;
            if (hostel.price > filters.budget) return false;
            if (filters.roomType && hostel.roomType !== filters.roomType) return false;
            if (filters.nearest.length > 0 && !filters.nearest.some(n => hostel.amenities.includes(n) || hostel.nearest === n)) return false;
            if (hostel.radius > filters.radius) return false;
            if (filters.services.length > 0 && !filters.services.every(s => hostel.amenities.includes(s))) return false;
            return true;
        });
    }, [filters]);

    return (
        <div className="bg-gray-50 font-sans">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-2 items-center flex-wrap sticky top-[64px] z-40 bg-gray-50/90 backdrop-blur-sm p-2 rounded-b-xl border-b border-x border-gray-200 shadow-sm">
                    <DropdownFilter title="Gender" options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }, { value: 'co-living', label: 'Co-Living' }]} selected={filters.gender} onSelect={(v) => handleFilterChange('gender', v)} renderLabel={(v) => v.charAt(0).toUpperCase() + v.slice(1)} />
                    <DropdownFilter title="Room Type" options={[{ value: '1-share', label: '1 Sharing' }, { value: '2-share', label: '2 Sharing' }, { value: '3-share', label: '3 Sharing' }, { value: '4-share', label: '4+ Sharing' }]} selected={filters.roomType} onSelect={(v) => handleFilterChange('roomType', v)} renderLabel={(v) => v.replace('-', ' Sharing')} />
                    <DropdownFilter title="Nearest to" options={['malls', 'hospitals', 'bus-stops', 'universities', 'parks', 'theaters', 'gym', 'marts', 'study-rooms', 'sports-clubs'].map(o => ({ value: o.replace(' ', '-'), label: o }))} selected={filters.nearest} onSelect={(v) => handleFilterChange('nearest', v)} renderLabel={(v) => `${v.length} selected`} multiSelect={true} />
                    <DropdownFilter title="Services" options={['washing-machine', 'ac', 'wifi', 'geaser', 'tv', 'parking'].map(o => ({ value: o, label: o.replace('-', ' ') }))} selected={filters.services} onSelect={(v) => handleFilterChange('services', v)} renderLabel={(v) => `${v.length} selected`} multiSelect={true} />

                    <div className="relative w-36 text-center">
                        <label htmlFor="budget" className="text-sm font-medium text-gray-700">Budget: ₹{filters.budget.toLocaleString('en-IN')}</label>
                        <input type="range" id="budget" min="10000" max="100000" step="1000" value={filters.budget} onChange={(e) => handleRangeChange('budget', e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-1"/>
                    </div>
                     <div className="relative w-36 text-center">
                        <label htmlFor="radius" className="text-sm font-medium text-gray-700">Radius: {filters.radius} km</label>
                        <input type="range" id="radius" min="1" max="10" step="1" value={filters.radius} onChange={(e) => handleRangeChange('radius', e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-1"/>
                    </div>
                    
                    <button onClick={clearFilters} className="p-2.5 rounded-full bg-gray-200 text-gray-600 transition-colors hover:bg-[rgb(253,69,23)] hover:text-white" title="Clear All Filters">
                        <XIcon />
                    </button>
                </div>

                <h1 className="text-2xl font-normal text-gray-800 mt-6 mb-2.5">Showing Hostels in <strong className="font-bold">{cityName || '...'}</strong></h1>
                
                <div className="mb-4 text-sm text-gray-600">
                    <p>Showing <strong>{filteredHostels.length}</strong> of <strong>{initialHostelData.length}</strong> properties</p>
                </div>
                
                 <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-2/3 flex flex-col gap-4">
                        {filteredHostels.length > 0 ? (
                            filteredHostels.map(hostel => <HostelCard hostel={hostel} key={hostel.id} />)
                        ) : (
                            <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                                <h3 className="text-xl font-semibold text-gray-700">No Hostels Found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting or clearing your filters to see more results.</p>
                            </div>
                        )}
                    </div>
                     <div className="lg:w-1/3 lg:sticky top-[160px] h-fit">
                        <div className="h-64 lg:h-96 w-full mb-5 shadow-md rounded-xl">
                            <iframe title="City Map" className="w-full h-full border-0 rounded-xl" src={`https://maps.google.com/maps?q=${encodeURIComponent(cityName)}&output=embed`}></iframe>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LocationDetailsPage;