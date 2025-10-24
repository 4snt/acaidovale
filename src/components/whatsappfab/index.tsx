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
      href="https://wa.me/19782235773" // Substitua SEUNUMERO pelo número com código do país
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon sx={{ color: 'white' }} />
    </Fab>
  );
}; 