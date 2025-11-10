// src/components/PanoramaViewer/PanoramaViewer.jsx
import React, { useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import './PanoramaViewer.css';

// Fallback local (coloca un PNG/JPG en public/imagenes/)
const FALLBACK_SRC = '/imagenes/fallback-panorama.jpg';

export default function PanoramaViewer({ location, isTransitioning }) {
  const [imgSrc, setImgSrc] = useState(null);

  // Normaliza y valida la URL que viene de datos
  const cleanedSrc = useMemo(() => {
    const raw = (location?.image || '').trim();
    if (!raw) return '';
    try {
      // Asegura que no haya caracteres invisibles ni espacios
      const normalized = raw.replace(/\s+/g, ' ').trim();

      // Rutas desde public deben empezar con “/”
      const withLeadingSlash =
        normalized.startsWith('/') ? normalized : `/${normalized}`;

      // Codifica la URL sin romper la sintaxis (evita net::ERR_INVALID_URL)
      // encodeURI conserva caracteres propios de la URI.
      const encoded = encodeURI(withLeadingSlash);

      return encoded;
    } catch {
      return '';
    }
  }, [location?.image]);

  // Decide qué src usar: el válido o fallback si viene vacío
  const effectiveSrc = imgSrc ?? (cleanedSrc || FALLBACK_SRC);

  return (
    <Box className="panorama-container">
      <Box className="location-banner">
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
          }}
        >
          {location?.name || 'Cargando...'}
        </Typography>
      </Box>

      <img
        src={effectiveSrc}
        alt={location?.name || 'Panorama'}
        className={`panorama-image ${isTransitioning ? 'fade-out' : 'fade-in'}`}
        // Si falla la imagen (404 o URL inválida), usa fallback
        onError={() => {
          if (effectiveSrc !== FALLBACK_SRC) {
            setImgSrc(FALLBACK_SRC);
          }
        }}
      />
    </Box>
  );
}
