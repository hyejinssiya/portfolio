import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Grid, List, ListItem, Typography } from '@mui/material';
import MainProjectList from './MainProjectList';

const MainProject = React.forwardRef<HTMLDivElement>((_, ref) => {
  const handleMouseOver = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.classList.add('over');
    document.querySelector('.cursor')?.classList.add('imgShow');
  };

  const handleMouseOut = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.classList.remove('over');
    document.querySelector('.cursor')?.classList.remove('imgShow');
  };

  return (
    <Box
      ref={ref}
      component="section"
      sx={{
        position: 'relative',
        py: { xs: 6, md: '100px' },
      }}
    >
      <Grid container spacing={{ xs: 4, md: 4 }} sx={{ alignItems: 'stretch' }}>
        <Grid
          size={{ xs: 12, md: 3 }}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'row', md: 'column' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-start' },
            gap: 3,
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.25rem', lg: '4rem' },
              letterSpacing: '3px',
              fontStyle: 'oblique',
              fontWeight: 700,
              lineHeight: 1,
              color: '#1f1f1f',
              textShadow: '-1px 0 #fff, 0 1px #fff, 1px 0 #fff, 0 -1px #fff',
              transition: 'all 0.3s',
              '&:hover': {
                color: '#fff',
              },
            }}
          >
            Project
          </Typography>

          <Box
            component={Link}
            to="/project01"
            aria-label="프로젝트 더보기"
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: { xs: 96, sm: 130, md: 180, lg: 220 },
              height: { xs: 96, sm: 130, md: 180, lg: 220 },
              flexShrink: 0,
              border: '2px solid #fff',
              bgcolor: 'transparent',
              borderRadius: '100%',
              overflow: 'hidden',
              textIndent: '-9999px',
              '&::before': {
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'block',
                content: '""',
                width: 0,
                height: 0,
                bgcolor: '#fff',
                borderRadius: '100%',
                transition: 'all 0.5s',
              },
              '&:hover::before': {
                width: '100%',
                height: '100%',
              },
              '&:hover span': {
                backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/arr_btn_up_b.png)`,
              },
            }}
          >
            <Box
              component="span"
              sx={{
                position: 'relative',
                zIndex: 1,
                display: 'block',
                width: { xs: 32, sm: 44, md: 56, lg: 64 },
                height: '100%',
                backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/arr_btn_up.png)`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                margin: 'auto',
              }}
            >
              더보기
            </Box>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <List disablePadding>
            {MainProjectList.map((mainProject) => (
              <ListItem key={mainProject.id} disablePadding sx={{ display: 'block' }}>
                <Box
                  component="a"
                  href={mainProject.link}
                  target="_blank"
                  rel="noreferrer"
                  onMouseOver={handleMouseOver}
                  onMouseOut={handleMouseOut}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2,
                    borderTop: '1px solid #fff',
                    borderBottom: '1px solid #fff',
                    py: { xs: 2.5, md: '30px' },
                    mt: '-1px',
                    fontSize: { xs: '1.15rem', sm: '1.6rem', md: '2rem', lg: '2.5rem' },
                    opacity: 0.5,
                    transition: 'all 0.3s',
                    '&:hover': {
                      opacity: 1,
                    },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      fontStyle: 'italic',
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: { xs: 2, sm: 4, md: '50px' },
                      minWidth: 0,
                    }}
                  >
                    <Box component="em" sx={{ flexShrink: 0 }}>
                      {mainProject.number}
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {mainProject.name}
                    </Box>
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      fontStyle: 'italic',
                      px: { xs: 0.5, md: '30px' },
                      flexShrink: 0,
                    }}
                  >
                    {mainProject.date}
                  </Box>
                </Box>
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>
    </Box>
  );
});

MainProject.displayName = 'MainProject';

export default MainProject;
