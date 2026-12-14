import React from 'react';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';

const Contact: React.FC = () => {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        py: { xs: 6, md: '100px' },
      }}
    >
      <Typography
        component="h3"
        sx={{
          textAlign: 'center',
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
        Contact
      </Typography>

      <Box
        sx={{
          maxWidth: 500,
          width: '100%',
          mx: 'auto',
          mt: { xs: 5, md: '80px' },
        }}
      >
        <Typography
          component="h4"
          sx={{
            fontSize: { xs: '1.5rem', md: '2rem' },
            fontWeight: 700,
            mb: 3,
          }}
        >
          연락을 기다립니다.
        </Typography>

        <Box
          component="form"
          method="POST"
          action="https://formspree.io/khl0211@gmail.com"
        >
          <Stack spacing={3}>
            <TextField
              fullWidth
              variant="standard"
              type="text"
              name="name"
              placeholder="Name"
              slotProps={{
                input: {
                  sx: {
                    fontSize: { xs: '1.05rem', md: '1.3rem' },
                    color: '#fff',
                    py: 0.5,
                  },
                },
              }}
              sx={{
                '& .MuiInput-underline:before': {
                  borderBottom: '2px solid #afafaf',
                },
                '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
                  borderBottom: '2px solid #fff',
                },
                '& .MuiInput-underline:after': {
                  borderBottom: '2px solid #8b00ff',
                },
              }}
            />

            <TextField
              fullWidth
              variant="standard"
              type="email"
              name="_replyto"
              placeholder="e-mail"
              slotProps={{
                input: {
                  sx: {
                    fontSize: { xs: '1.05rem', md: '1.3rem' },
                    color: '#fff',
                    py: 0.5,
                  },
                },
              }}
              sx={{
                '& .MuiInput-underline:before': {
                  borderBottom: '2px solid #afafaf',
                },
                '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
                  borderBottom: '2px solid #fff',
                },
                '& .MuiInput-underline:after': {
                  borderBottom: '2px solid #8b00ff',
                },
              }}
            />

            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              name="message"
              placeholder="Message"
              slotProps={{
                input: {
                  sx: {
                    fontSize: { xs: '1.05rem', md: '1.3rem' },
                    color: '#fff',
                  },
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderWidth: '2px',
                    borderColor: '#afafaf',
                    borderRadius: '5px',
                  },
                  '&:hover fieldset': {
                    borderColor: '#fff',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b00ff',
                  },
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                py: 1.75,
                bgcolor: '#fff',
                color: '#222',
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                fontWeight: 700,
                borderRadius: '5px',
                '&:hover': {
                  bgcolor: '#8b00ff',
                  color: '#fff',
                },
              }}
            >
              Send
            </Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
