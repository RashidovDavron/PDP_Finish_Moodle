'use client';

import React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import { usePathname } from 'next/navigation';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBarMui from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';

import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Link from 'next/link';

import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';

import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartPie,
  faUsers,
  faUserTie,
  faFolderOpen,
  faCalendar,
  faListCheck,
  faGear,
} from '@fortawesome/free-solid-svg-icons';

import { Avatar } from '@mui/material';

const drawerWidth = 240;

const Main = styled('main')(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  marginLeft: open ? 0 : -drawerWidth,
  transition: 'margin 0.3s',
}));

const AppBar = styled(AppBarMui)(({ theme, open }) => ({
  transition: 'all 0.3s',
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: drawerWidth,
  }),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 2),
  ...theme.mixins.toolbar,
}));

export default function Layout({ children }) {
  const theme = useTheme();
  const pathname = usePathname();

  const [open, setOpen] = React.useState(false);

  const menu = [
    { text: 'Dashboard', icon: faChartPie, path: '/' },
    { text: 'Teams', icon: faUsers, path: '/teams' },
    { text: 'Employees', icon: faUserTie, path: '/employees' },
    { text: 'Projects', icon: faFolderOpen, path: '/projects' },
    { text: 'Meetings', icon: faCalendar, path: '/meetings' },
    { text: 'Tasks', icon: faListCheck, path: '/tasks' },
    { text: 'Settings', icon: faGear, path: '/settings' },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* APPBAR */}
      <AppBar position="fixed" open={open}>
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {!open && (
              <IconButton color="inherit" onClick={() => setOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}

            <Box sx={{ ml: 2 }}>
              <Typography variant="h6">Good Morning Anima</Typography>
              <Typography variant="body2">Hope you have a good day</Typography>
            </Box>
          </Box>

          {/* RIGHT SIDE */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Search */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#f5f5f5',
                borderRadius: 2,
                px: 2,
                py: 0.5,
              }}
            >
              <SearchIcon sx={{ mr: 1 }} />
              <InputBase placeholder="Search..." />
            </Box>

            {/* Notification */}
            <IconButton color="inherit">
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Avatar */}
            <Avatar src="https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg" />
          </Box>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: drawerWidth,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
          },
        }}
      >
        <DrawerHeader>
          <Typography variant="h6">Teamify</Typography>

          <IconButton onClick={() => setOpen(false)}>
            {theme.direction === 'ltr' ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>

        <Divider />

        {/* MENU */}
        <List>
          {menu.map((item) => {
            const active = pathname === item.path;

            return (
              <Link
                key={item.text}
                href={item.path}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      mx: 1,
                      borderRadius: 2,
                      mb: 0.5,

                      backgroundColor: active ? '#1976d2' : 'transparent',
                      color: active ? '#fff' : 'inherit',

                      '&:hover': {
                        backgroundColor: active ? '#1565c0' : '#f5f5f5',
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: active ? '#fff' : '#555',
                        minWidth: 35,
                      }}
                    >
                      <FontAwesomeIcon icon={item.icon} />
                    </ListItemIcon>

                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              </Link>
            );
          })}
        </List>
      </Drawer>

      {/* PAGE CONTENT */}
      <Main open={open}>
        <DrawerHeader />
        {children}
      </Main>
    </Box>
  );
}
