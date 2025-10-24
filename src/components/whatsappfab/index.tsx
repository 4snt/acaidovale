import React from 'react';
import { Fab } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export const WhatsAppFab: React.FC = () => {
  return (
    <Fab
      color="success"
      aria-label="whatsapp"
      sx={{
        position: 'fixed',
        bottom: 32,
        right: 32,
        backgroundColor: '#25D366',
        '&:hover': {
          backgroundColor: '#128C7E',
        }
      }}
  href="https://wa.me/5511999999999" // Substitua pelo número com código do país (ex.: 5511999999999)
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon sx={{ color: 'white' }} />
    </Fab>
  );
}; 