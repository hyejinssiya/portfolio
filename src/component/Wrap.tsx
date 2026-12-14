import React from 'react';
import { Box } from '@mui/material';

interface WrapProps {
  children: React.ReactNode;
  collapsed?: boolean;
}

const Wrap: React.FC<WrapProps> = ({ children, collapsed = false }) => {
  return (
    <Box
      className={`wrap${collapsed ? ' open' : ''}`}
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        position: 'relative',
      }}
    >
      {children}
    </Box>
  );
};

export default Wrap;
