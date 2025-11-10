// src/components/MiniMap/MiniMap.jsx
import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import './MiniMap.css';

export default function MiniMap({
  mapImage,
  locations,
  currentLocationId,
  onLocationSelect
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleMapClick = () => {
    if (!isExpanded) setIsExpanded(true);
  };

  const handleLocationMarkerClick = (locationId) => {
    onLocationSelect(locationId);
    setIsExpanded(false);
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsExpanded(false);
  };

  return (
    <Box className={`minimap-wrapper ${isExpanded ? 'expanded' : 'compact'}`}>
      <Box className="minimap-container" onClick={handleMapClick}>
        <img src={mapImage} alt="Mapa del campus" className="minimap-image" />

        <svg className="minimap-markers" viewBox="0 0 100 100" preserveAspectRatio="none">
          {locations.map((loc) => (
            <g key={loc.id}>
              <circle
                cx={loc.mapPosition.x}
                cy={loc.mapPosition.y}
                r={isExpanded ? 4 : 3}
                className={`location-marker ${loc.id === currentLocationId ? 'current' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLocationMarkerClick(loc.id);
                }}
                style={{ cursor: 'pointer' }}
              />
              {isExpanded && (
                <text
                  x={loc.mapPosition.x}
                  y={loc.mapPosition.y - 8}
                  className="location-label"
                  textAnchor="middle"
                >
                  {loc.name}
                </text>
              )}
            </g>
          ))}
        </svg>

        {isExpanded && (
          <IconButton
            className="minimap-close-btn"
            onClick={handleClose}
            size="small"
            sx={{ color: '#fff' }}
            aria-label="Cerrar"
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}
