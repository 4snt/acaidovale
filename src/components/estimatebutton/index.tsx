import React, { useState } from 'react';
import { Button, Box, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { QuoteForm } from '../QuoteForm';

export const RequestEstimateButton: React.FC = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);

  return (
    <>
      <Button 
        variant="contained" 
        onClick={() => setIsFormVisible(true)}
        sx={{
          backgroundColor: '#229943',
          color: '#fff',
          '&:hover': {
            backgroundColor: '#1a7a35',
          }
        }}
      >
        Request Free Estimate
      </Button>

      {isFormVisible && (
        <>
          {/* Fundo escuro cobrindo toda a tela */}
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 9999,
            }}
            onClick={() => setIsFormVisible(false)}
          />

          {/* Modal Centralizado */}
          <Box 
            sx={{ 
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 10000,
              width: '90%', // Usa mais espaço disponível
              maxWidth: '800px', // Aumentei o limite do tamanho para telas grandes
              height: '80vh', // Usa 80% da altura da tela
              maxHeight: '90vh', // Limita a altura máxima
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: 3,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto', // Permite rolagem caso o conteúdo fique muito grande
            }}
          >
            {/* Botão "Fechar" no canto superior direito */}
            <IconButton
              onClick={() => setIsFormVisible(false)}
              sx={{
                position: 'absolute',
                top: 15,
                right: 15,
                color: '#D32F2F',
                '&:hover': { color: '#B71C1C' }
              }}
            >
              <CloseIcon fontSize="large" />
            </IconButton>

            {/* Formulário */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <QuoteForm />
            </Box>
          </Box>
        </>
      )}
    </>
  );
};
