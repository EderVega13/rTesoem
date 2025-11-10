import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import Header from './components/Header/Header.jsx';
import PanoramaViewer from './components/PanoramaViewer/PanoramaViewer.jsx';
import NavigationControls from './components/NavigationControls/NavigationControls.jsx';
import MiniMap from './components/MiniMap/MiniMap.jsx';

import { locations, campusMapImage } from './data/locationsData.js';
import './styles/App.css';

const greenTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#2e7d32', light: '#4caf50', dark: '#1b5e20' },
    secondary: { main: '#81c784', light: '#a5d6a7', dark: '#2e7d32' },
    background: { default: '#0d3a0d', paper: '#1b5e20' }
  }
});

export default function App() {
  const [currentLocationId, setCurrentLocationId] = useState('entrada');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentLocation = locations.find(l => l.id === currentLocationId);

  const handleNavigate = (id) => {
    if (!id) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentLocationId(id);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <ThemeProvider theme={greenTheme}>
      <CssBaseline />
      <Box className="app-container">
        <Header />
        <Box className="main-content">
          <PanoramaViewer location={currentLocation} isTransitioning={isTransitioning} />
          <NavigationControls connections={currentLocation?.connections} onNavigate={handleNavigate} />
          <MiniMap
            mapImage={campusMapImage}
            locations={locations}
            currentLocationId={currentLocationId}
            onLocationSelect={handleNavigate}
          />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
