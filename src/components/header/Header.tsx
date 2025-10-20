import { Avatar, Box, Typography } from '@mui/material';

export default function Header() {
  return (
    <Box
      component="header"
      position="fixed"
      sx={{
        width: '100%',
        height: 64,
        bgcolor: 'primary.main',
        px: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'common.white',
        boxShadow: 2,
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box component="img" src="/logo.webp" alt="YourSite" sx={{ height: 32, width: 'auto' }} />
      </Box>

      <Typography
        variant="h6"
        component="div"
        sx={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          fontWeight: 'bold',
          whiteSpace: 'nowrap'
        }}
      >
        Delivery Tracker
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar sx={{ bgcolor: 'secondary.main' }}>A</Avatar>
        <Typography fontWeight="bold" variant="body1">
          Logged in as: Admin
        </Typography>
      </Box>
    </Box>
  );
}
