import React from 'react';
import { motion } from 'framer-motion';
import { Box, List, ListItem } from '@mui/material';

interface PersonalProject {
  title: string;
  tech: string;
  link: string;
}

const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    title: 'SUBWAY',
    tech: 'Vue.js',
    link: 'https://guileless-kitsune-c64a4d.netlify.app/',
  },
  {
    title: '부동산커뮤니티앱(가상)',
    tech: 'Next.js · TypeScript · Zustand',
    link: 'https://jib-nuri.vercel.app',
  },
  {
    title: '시니어 소모임 앱(가상)',
    tech: 'React Native (Expo) · TypeScript · Supabase',
    link: 'https://moimtong.vercel.app',
  },
];

const Project02: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <List disablePadding className="pers_list">
        {PERSONAL_PROJECTS.map((project) => (
          <ListItem
            key={project.title}
            disablePadding
            sx={{ display: 'block', mb: { xs: 3, md: 4 } }}
          >
            <Box
              component="a"
              className="pers_link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              sx={{
                display: 'block',
                width: { xs: '100%', md: '100%', lg: '90%' },
                fontSize: { xs: '1.6rem', sm: '2.4rem', md: '3.25rem', lg: '4rem' },
                fontWeight: 700,
                borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
                pb: 0,
                lineHeight: 1.3,
              }}
            >
              {project.title}{' '}
              <Box
                component="span"
                sx={{
                  display: { xs: 'block', sm: 'inline-block' },
                  fontSize: { xs: '0.95rem', sm: '1.25rem', md: '1.5rem', lg: '1.75rem' },
                  fontWeight: 500,
                  color: 'text.secondary',
                  ml: { xs: 0, sm: '12px' },
                  mt: { xs: 0.5, sm: 0 },
                }}
              >
                {project.tech}
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>
    </motion.div>
  );
};

export default Project02;
