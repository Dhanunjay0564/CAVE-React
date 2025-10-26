import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LocationPage from './components/LocationPage.jsx'; // Your hostel list
import HostelDetailsPage from './components/HostelDetailsPage.jsx';   // Your new details page

function App() {
  return (
    <Routes>
      {/* Route 1: Your main page (the list of hostels) */}
      {/* This will match "/" or "/location/mumbai", etc. */}
      <Route path="/" element={<LocationPage />} />
      <Route path="/location/:cityName" element={<LocationPage />} />

      {/* Route 2: Your new details page */}
      <Route path="/hostel-details" element={<HostelDetailsPage />} />
    </Routes>
  );
}

export default App;