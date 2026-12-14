import React from 'react';
import { motion } from 'framer-motion';
import { Box, List, ListItem } from '@mui/material';

const Project02: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <List disablePadding className="pers_list">
        <ListItem disablePadding sx={{ display: 'block' }}>
          <Box
            component="a"
            className="pers_link"
            href="https://guileless-kitsune-c64a4d.netlify.app/"
            target="_blank"
            rel="noreferrer"
            sx={{
              display: 'block',
              width: { xs: '100%', md: '65%', lg: '50%' },
              fontSize: { xs: '2rem', sm: '3rem', md: '4rem' },
              fontWeight: 700,
              borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
              pb: 1,
            }}
          >
            SUBWAY{' '}
            <Box
              component="span"
              sx={{
                fontSize: { xs: '1.1rem', sm: '1.5rem', md: '2rem' },
                ml: '10px',
              }}
            >
              Vue.js
            </Box>
          </Box>
        </ListItem>
      </List>
    </motion.div>
  );
};

export default Project02;
