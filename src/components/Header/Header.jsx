import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import './Header.css';

export default function Header() {
  const handleMenuClick = (menuItem) => {
    console.log('Menú:', menuItem);
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1300, bgcolor: '#1b5e20' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          TESOEM
        </Typography>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" onClick={() => handleMenuClick('Sobre nosotros')}>Sobre nosotros</Button>
          <Button color="inherit" onClick={() => handleMenuClick('Contacto')}>Contacto</Button>
          <Button color="inherit" onClick={() => handleMenuClick('Información sobre esta área')}>Información sobre esta área</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
