import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Box } from '@mui/material';
import MainVisual from '../component/MainVisual';
import MainProject from '../component/MainProject';
import Contact from '../component/Contact';

interface HomeProps {
  collapsed?: boolean;
}

const Home: React.FC<HomeProps> = ({ collapsed = false }) => {
  const { scrollYProgress } = useScroll();
  const projectSection = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Box
        component={motion.div}
        style={{ scaleX: scrollYProgress }}
        sx={{
          position: 'fixed',
          top: { xs: '64px', md: 0 },
          left: { xs: 0, md: collapsed ? '85px' : '270px' },
          right: 0,
          height: { xs: '6px', md: '10px' },
          bgcolor: '#8b00ff',
          transformOrigin: '0%',
          zIndex: 1100,
          transition: 'left 0.3s cubic-bezier(0.2, 0, 0, 1)',
        }}
      />
      <MainVisual />
      <MainProject ref={projectSection} />
      <Contact />
    </motion.div>
  );
};

export default Home;
