import React from 'react';
import { Box, IconButton } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import './NavigationControls.css';

export default function NavigationControls({ connections, onNavigate }) {
  return (
    <Box className="nav-controls-container">
      <Box className="nav-buttons-row">
        <IconButton disabled={!connections?.forward} onClick={() => connections?.forward && onNavigate(connections.forward)} size="small" sx={{ color:'#4caf50','&:hover':{backgroundColor:'rgba(76,175,80,0.2)'},'&:disabled':{color:'rgba(76,175,80,0.3)'}}} title="Arriba"><ArrowUpwardIcon/></IconButton>
        <IconButton disabled={!connections?.left} onClick={() => connections?.left && onNavigate(connections.left)} size="small" sx={{ color:'#81c784','&:hover':{backgroundColor:'rgba(129,199,132,0.2)'},'&:disabled':{color:'rgba(129,199,132,0.3)'}}} title="Izquierda"><ArrowBackIcon/></IconButton>
        <IconButton disabled={!connections?.back} onClick={() => connections?.back && onNavigate(connections.back)} size="small" sx={{ color:'#2e7d32','&:hover':{backgroundColor:'rgba(46,125,50,0.2)'},'&:disabled':{color:'rgba(46,125,50,0.3)'}}} title="Abajo"><ArrowDownwardIcon/></IconButton>
        <IconButton disabled={!connections?.right} onClick={() => connections?.right && onNavigate(connections.right)} size="small" sx={{ color:'#66bb6a','&:hover':{backgroundColor:'rgba(102,187,106,0.2)'},'&:disabled':{color:'rgba(102,187,106,0.3)'}}} title="Derecha"><ArrowForwardIcon/></IconButton>
      </Box>
    </Box>
  );
}
