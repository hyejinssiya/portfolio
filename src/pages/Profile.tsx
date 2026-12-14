import React from 'react';
import { motion } from 'framer-motion';
import { Box, Grid, List, ListItem, Typography } from '@mui/material';

const SKILLS = [
  'HTML',
  'CSS',
  'SCSS',
  'jQuery',
  'Javascript',
  'Typescript',
  'React',
  'Vue',
  'Git',
  '웹접근성(Web Accessibility)',
  '크로스브라우징',
];

const TOOLS = [
  'VSCode',
  'Github',
  'GitLab',
  'Bitbucket',
  'Photoshop',
  'Adobe XD',
  'Figma',
  'Zeplin',
];

const CAREERS = [
  {
    period: '2023.01 ~ 엔에스원소프트',
    role: '담당업무 : 웹사이트 구축 및 유지보수',
    projects:
      '주요프로젝트 : LTE-A NMS, Portal(인천공항) / DTRO 대구교통공사 / 스마트 함정 WEB, APP / 연안 빅데이터 센터 등',
  },
  {
    period: '2022.07 ~ 2022.12 서밋코퍼레이션',
    role: '담당업무 : 웹사이트 구축 및 유지보수',
    projects: '주요프로젝트 : SK렌터카 닷컴 리뉴얼 / 빌리카 리뉴얼',
  },
  {
    period: '2019.07 ~ 2022.06 오픈필드',
    role: '담당업무 : 웹사이트 구축 및 유지보수',
    projects:
      '주요프로젝트 : LG유플러스 차량관제(사용자), IOT(관리자), 비즈마켓 / SK렌터카 기업 리뉴얼 / 국립중앙과학관 통합예약 / 성보문화재보존관리시스템 등',
  },
];

const Profile: React.FC = () => {
  const columnSx = {
    borderRight: { xs: 'none', md: '1px solid rgba(255, 255, 255, 0.5)' },
    borderBottom: { xs: '1px solid rgba(255, 255, 255, 0.3)', md: 'none' },
    pb: { xs: 4, md: 0 },
    pr: { xs: 0, md: 3 },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Typography
        component="h2"
        sx={{
          fontSize: { xs: '2.5rem', sm: '3.75rem', md: '5rem' },
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        WEB PUBLISHER
        <Box
          component="span"
          sx={{
            display: 'block',
            fontSize: { xs: '1.5rem', sm: '2.25rem', md: '3rem' },
            mt: 1,
          }}
        >
          권혜진
        </Box>
      </Typography>

      <Grid
        container
        spacing={{ xs: 4, md: 4 }}
        sx={{ pt: { xs: 4, md: '60px' } }}
      >
        <Grid size={{ xs: 12, md: 4 }} sx={columnSx}>
          <Typography
            component="p"
            sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 700, mb: 1.5 }}
          >
            Skill
          </Typography>
          <List disablePadding>
            {SKILLS.map((skill) => (
              <ListItem key={skill} disablePadding sx={{ display: 'block' }}>
                <Typography
                  sx={{ fontSize: { xs: '1.05rem', md: '1.35rem' }, lineHeight: 1.7 }}
                >
                  {skill}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }} sx={columnSx}>
          <Typography
            component="p"
            sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 700, mb: 1.5 }}
          >
            Tool
          </Typography>
          <List disablePadding>
            {TOOLS.map((tool) => (
              <ListItem key={tool} disablePadding sx={{ display: 'block' }}>
                <Typography
                  sx={{ fontSize: { xs: '1.05rem', md: '1.35rem' }, lineHeight: 1.7 }}
                >
                  {tool}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography
            component="p"
            sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 700, mb: 1.5 }}
          >
            Career
          </Typography>
          {CAREERS.map((career) => (
            <Box key={career.period} component="dl" sx={{ lineHeight: 1.6, mt: 2 }}>
              <Typography
                component="dt"
                sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, fontWeight: 700, mb: 0.5 }}
              >
                {career.period}
              </Typography>
              <Typography
                component="dd"
                sx={{ fontSize: { xs: '0.95rem', md: '1rem' }, color: 'text.secondary' }}
              >
                {career.role}
              </Typography>
              <Typography
                component="dd"
                sx={{ fontSize: { xs: '0.95rem', md: '1rem' }, color: 'text.secondary' }}
              >
                {career.projects}
              </Typography>
            </Box>
          ))}
        </Grid>
      </Grid>
    </motion.div>
  );
};

export default Profile;
