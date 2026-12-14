import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material';
import { ProjectItem } from '../types/project';

interface ProjectList01Props {
  project: ProjectItem;
}

const ProjectList01: React.FC<ProjectList01Props> = ({ project }) => {
  return (
    <motion.div
      layout
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 0.96 }}
      style={{ height: '100%' }}
    >
      <Card
        elevation={0}
        sx={{
          height: '100%',
          bgcolor: 'transparent',
          color: '#fff',
          borderRadius: '1rem',
        }}
      >
        <CardActionArea
          component="a"
          href={project.link}
          target="_blank"
          rel="noreferrer"
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'flex-start',
            borderRadius: '1rem',
          }}
        >
          <CardMedia
            component="img"
            image={project.imgUrl}
            alt={project.name}
            sx={{
              width: '100%',
              aspectRatio: '16 / 10',
              objectFit: 'cover',
              borderRadius: '1rem',
              mb: 1.5,
            }}
          />
          <CardContent sx={{ p: 0.5, '&:last-child': { pb: 0.5 } }}>
            <Typography
              component="h2"
              sx={{ fontSize: '1.2rem', fontWeight: 700, mb: 1 }}
            >
              {project.name}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.95rem', color: 'text.secondary', mb: 0.5 }}>
              {project.cbt}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.95rem', color: 'text.secondary', mb: 0.5 }}>
              {project.skill}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.95rem', color: 'text.secondary' }}>
              {project.date}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </motion.div>
  );
};

export default ProjectList01;
