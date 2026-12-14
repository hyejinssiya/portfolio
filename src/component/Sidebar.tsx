import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { SidebarMenuItem } from '../types/project';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const EXPANDED_WIDTH = 270;
const COLLAPSED_WIDTH = 85;

const menus: SidebarMenuItem[] = [
  {
    id: '1',
    link: '/',
    menu: 'Home',
    img: `${process.env.PUBLIC_URL}/assets/images/ico_home.png`,
  },
  {
    id: '2',
    link: '/project01',
    menu: 'Project',
    img: `${process.env.PUBLIC_URL}/assets/images/ico_project01.png`,
  },
  {
    id: '3',
    link: '/project02',
    menu: 'Project (personal)',
    img: `${process.env.PUBLIC_URL}/assets/images/ico_project02.png`,
  },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggleCollapse }) => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const isMenuActive = (link: string): boolean => {
    if (link === '/') {
      return location.pathname === '/' || location.pathname === '';
    }
    return location.pathname === link;
  };

  const drawerWidth = isMobile ? EXPANDED_WIDTH : collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;
  const showFull = isMobile || !collapsed;

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: '#1f1f1f',
        px: '15px',
        py: { xs: 3, md: '50px' },
        position: 'relative',
        overflowX: 'hidden',
        '&::after': isMobile
          ? undefined
          : {
              content: '""',
              display: 'block',
              width: '1px',
              height: '100%',
              bgcolor: 'rgba(255, 255, 255, 0.3)',
              position: 'absolute',
              right: 0,
              top: 0,
              animation: 'sidebarLine 1s linear 0s alternate',
            },
      }}
    >
      <Box>
        {!isMobile && (
          <IconButton
            onClick={onToggleCollapse}
            aria-label={collapsed ? '사이드바 열기' : '사이드바 닫기'}
            sx={{
              position: 'absolute',
              right: collapsed ? '20px' : '30px',
              top: '60px',
              width: 45,
              height: 45,
              border: '3px solid #fff',
              borderRadius: '10px',
              bgcolor: '#1f1f1f',
              transition: 'all 0.3s',
              p: 0,
              '&:hover': {
                borderRadius: '100%',
                bgcolor: '#1f1f1f',
                '&::after': {
                  animation: collapsed
                    ? 'arrMotion02 0.35s linear 0s infinite alternate'
                    : 'arrMotion 0.35s linear 0s infinite alternate',
                },
              },
              '&::after': {
                content: '""',
                display: 'block',
                width: '100%',
                height: '100%',
                background: `url(${process.env.PUBLIC_URL}/assets/images/arr_left.png) no-repeat center`,
                backgroundSize: '15px',
                transform: collapsed ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.3s',
              },
            }}
          />
        )}

        <Box
          component="h1"
          sx={{
            mt: { xs: 1, md: '65px' },
            mb: { xs: 4, md: '55px' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'space-between' : 'flex-start',
          }}
        >
          <Box
            component={Link}
            to="/"
            onClick={handleNavClick}
            sx={{
              position: 'relative',
              left: showFull ? '-8px' : 0,
              display: 'block',
              width: showFull ? 70 : 50,
              transition: 'width 0.3s',
            }}
          >
            <img src={`${process.env.PUBLIC_URL}/assets/images/logo.png`} alt="logo" />
          </Box>
          {isMobile && (
            <IconButton onClick={handleDrawerToggle} aria-label="메뉴 닫기" sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          )}
        </Box>

        <List disablePadding>
          {menus.map((item) => {
            const active = isMenuActive(item.link);
            const button = (
              <ListItemButton
                component={NavLink}
                to={item.link}
                onClick={handleNavClick}
                sx={{
                  borderRadius: '10px',
                  py: '15px',
                  px: showFull ? '15px' : 0,
                  my: '10px',
                  justifyContent: showFull ? 'flex-start' : 'center',
                  bgcolor: active ? '#8b00ff' : 'transparent',
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: '#8b00ff',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: showFull ? 36 : 'auto',
                    mr: showFull ? 1 : 0,
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.menu}
                    sx={{ width: 22, height: 22, objectFit: 'contain' }}
                  />
                </ListItemIcon>
                {showFull && (
                  <ListItemText
                    primary={item.menu}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: '18px',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          color: '#fff',
                        },
                      },
                    }}
                  />
                )}
              </ListItemButton>
            );

            return (
              <ListItem key={item.id} disablePadding sx={{ display: 'block' }}>
                {!showFull ? (
                  <Tooltip title={item.menu} placement="right" arrow>
                    {button}
                  </Tooltip>
                ) : (
                  button
                )}
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Profile Link */}
      <Box
        sx={{
          position: 'relative',
          pt: 4,
          pb: { xs: 1, md: 2 },
          pl: showFull ? '5px' : 0,
          display: 'flex',
          justifyContent: showFull ? 'flex-start' : 'center',
          '&:hover .profile-tip': {
            opacity: 1,
            visibility: 'visible',
          },
        }}
      >
        <Box
          component={Link}
          to="/profile"
          onClick={handleNavClick}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            position: 'relative',
            whiteSpace: 'nowrap',
          }}
        >
          <Avatar
            src={`${process.env.PUBLIC_URL}/assets/images/img_avatar.png`}
            alt="Hyejin Kwon"
            sx={{ width: 40, height: 40, bgcolor: '#fff' }}
          />
          {showFull && (
            <Typography sx={{ fontSize: '15px', fontWeight: 500, color: '#fff' }}>
              Hyejn.Kwon
            </Typography>
          )}

          <Box
            className="profile-tip"
            sx={{
              position: 'absolute',
              top: '-48px',
              left: showFull ? 0 : '50%',
              transform: showFull ? 'none' : 'translateX(-15%)',
              width: 200,
              height: 30,
              lineHeight: '30px',
              color: '#222',
              bgcolor: '#fff',
              borderRadius: '20px',
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 700,
              transition: 'opacity 0.3s',
              opacity: showFull ? 1 : 0,
              visibility: showFull ? 'visible' : 'hidden',
              pointerEvents: 'none',
              zIndex: 20,
              '&::after': {
                content: '""',
                display: 'block',
                width: '14px',
                height: '10px',
                background: `url(${process.env.PUBLIC_URL}/assets/images/tri_down.png) no-repeat`,
                position: 'relative',
                left: '13px',
                top: '-2px',
              },
            }}
          >
            제가 궁금하세요?{' '}
            <Box component="strong" sx={{ color: '#8b00ff', fontWeight: 700 }}>
              클릭클릭!!
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      {isMobile && (
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            bgcolor: 'rgba(31, 31, 31, 0.92)',
            backdropFilter: 'blur(8px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64 }}>
            <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', width: 46 }}>
              <img src={`${process.env.PUBLIC_URL}/assets/images/logo.png`} alt="logo" />
            </Box>
            <IconButton
              color="inherit"
              aria-label="메뉴 열기"
              edge="end"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      )}

      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: EXPANDED_WIDTH,
              bgcolor: '#1f1f1f',
              borderRight: '1px solid rgba(255,255,255,0.2)',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          open
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              bgcolor: '#1f1f1f',
              border: 'none',
              overflowX: 'hidden',
              transition: 'width 0.3s cubic-bezier(0.2, 0, 0, 1)',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}
    </>
  );
};

export default Sidebar;
