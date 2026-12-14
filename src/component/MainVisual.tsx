import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Box, Typography } from '@mui/material';

const MainVisual: React.FC = () => {
  const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.offsetHeight,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    AOS.init();
  }, []);

  const titleSx = {
    fontFamily: "'Righteous', cursive",
    fontSize: { xs: '2.75rem', sm: '4.25rem', md: '5.5rem', lg: '7rem' },
    letterSpacing: { xs: '1px', md: '3px' },
    lineHeight: 1.25,
  };

  return (
    <Box
      className="main_visual"
      sx={{
        position: 'relative',
        minHeight: { xs: 'calc(100vh - 120px)', md: 'calc(100vh - 160px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        pb: { xs: 6, md: 10 },
      }}
    >
      <Box className="main_title">
        <Box className="main_txt">
          <Typography
            component="p"
            className="main_txt_line"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-duration="500"
            sx={titleSx}
          >
            <span>2027</span>
          </Typography>
          <Typography
            component="p"
            className="main_txt_line"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-duration="1000"
            sx={titleSx}
          >
            <span>Portfolio</span>
          </Typography>
          <Typography
            component="p"
            className="main_txt_line"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-duration="1500"
            sx={titleSx}
          >
            <span>Kwon Hyejin</span>
          </Typography>
          <Typography
            component="p"
            className="main_txt_line"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-duration="2000"
            sx={{
              ...titleSx,
              ml: { xs: 0, sm: '20%', md: '35%', lg: '40%' },
            }}
          >
            <span>Publisher</span>
          </Typography>
        </Box>

        <Typography
          className="desc"
          sx={{
            fontSize: { xs: '0.875rem', md: '1rem' },
            ml: { xs: 0, sm: '20%', md: '35%', lg: '40%' },
            mt: { xs: 3, md: '30px' },
            opacity: 0.6,
          }}
        >
          본 포트폴리오는 React, TypeScript, MUI 기반의 반응형 사이트로 제작되었습니다.
        </Typography>
      </Box>

      <Box
        className="scroll_down"
        onClick={scrollToBottom}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') scrollToBottom();
        }}
        sx={{
          width: 120,
          mx: 'auto',
          mt: { xs: 6, md: 8 },
          textAlign: 'center',
          cursor: 'pointer',
        }}
      >
        <div className="mouse_shape">
          <div className="mouse_animation" />
        </div>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          scroll down
        </Typography>
      </Box>
    </Box>
  );
};

export default MainVisual;
