import React from 'react';
import { Box } from '@mui/material';

interface InnerProps {
  children: React.ReactNode;
  collapsed?: boolean;
}

const Inner: React.FC<InnerProps> = ({ children, collapsed = false }) => {
  return (
    <Box
      component="main"
      className="inner"
      sx={{
        ml: { xs: 0, md: collapsed ? '85px' : '270px' },
        pt: { xs: '88px', md: '80px', lg: '100px' },
        pb: { xs: 6, md: '80px', lg: '100px' },
        px: { xs: 2.5, sm: 4, md: 6, lg: '100px' },
        transition: 'margin-left 0.3s cubic-bezier(0.2, 0, 0, 1)',
        minHeight: '100vh',
      }}
    >
      {children}
    </Box>
  );
};

export default Inner;
