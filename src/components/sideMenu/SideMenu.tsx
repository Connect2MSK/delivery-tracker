import { KeyboardDoubleArrowLeft, KeyboardDoubleArrowRight } from '@mui/icons-material';
import {
  alpha,
  Backdrop,
  Box,
  Divider,
  Drawer as MuiDrawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Tooltip
} from '@mui/material';
import { useState } from 'react';
import { SideMenuItems } from './SideMenuItems';

export default function SideMenu() {
  const [expanded, setExpanded] = useState(false);

  const MINI_WIDTH = 44; // collapsed width
  const DRAWER_WIDTH = 240; // expanded width

  const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== 'open'
  })<{ open: boolean }>(({ theme, open }) => ({
    width: open ? DRAWER_WIDTH : MINI_WIDTH,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    '& .MuiDrawer-paper': {
      width: open ? DRAWER_WIDTH : MINI_WIDTH,
      overflowX: 'hidden',
      boxSizing: 'border-box',
      transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen
      })
    }
  }));

  const DrawerHeader = styled('div')(({ theme }) => ({
    ...theme.mixins.toolbar
  }));

  const toggleDrawer = () => {
    setExpanded(!expanded);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Backdrop
        sx={{
          color: '#fff',
          backgroundColor: alpha('#000000', 0.5)
        }}
        open={expanded}
        onClick={toggleDrawer}
      />

      <Drawer variant="permanent" open={expanded}>
        <DrawerHeader />
        <List>
          <ListItem key="menu-title" disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              sx={{
                minHeight: 48,
                px: 2.5,
                justifyContent: expanded ? 'initial' : 'center',
                alignItems: 'center',
                transition: 'background-color 0.2s',
                '&:hover': {
                  backgroundColor: 'transparent'
                }
              }}
              onClick={toggleDrawer}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: expanded ? 1.5 : 'auto',
                  color: 'black',
                  display: 'flex',
                  justifyContent: expanded ? 'flex-start' : 'center',
                  alignItems: 'center',
                  transition: 'margin 0.3s'
                }}
              >
                {expanded ? <KeyboardDoubleArrowLeft /> : <KeyboardDoubleArrowRight />}
              </ListItemIcon>
              <ListItemText
                primary="Menu"
                sx={{ opacity: expanded ? 1 : 0, transition: 'opacity 0.3s' }}
              />
            </ListItemButton>
          </ListItem>
          <Divider />

          {SideMenuItems.map((item) => (
            <ListItem key={item.label} disablePadding sx={{ display: 'block' }}>
              <Tooltip
                title={expanded ? '' : item.label}
                placement="right"
                arrow
                disableHoverListener={expanded}
              >
                <ListItemButton
                  sx={{
                    minHeight: 48,
                    justifyContent: expanded ? 'initial' : 'center',
                    px: 2.5
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: expanded ? 1.5 : 'auto',
                      justifyContent: 'center'
                    }}
                  >
                    {item.icon instanceof String || typeof item.icon === 'string' ? (
                      <span style={{ fontSize: 24 }}>{item.icon}</span>
                    ) : (
                      <item.icon sx={{ color: 'black' }} />
                    )}
                  </ListItemIcon>
                  <ListItemText primary={item.label} sx={{ opacity: expanded ? 1 : 0 }} />
                </ListItemButton>
              </Tooltip>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
