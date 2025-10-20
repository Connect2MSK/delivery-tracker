import { Box, CssBaseline, StyledEngineProvider } from '@mui/material';
import type { PropsWithChildren } from 'react';
import Header from '../header/Header';
import SideMenu from '../sideMenu/SideMenu';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <StyledEngineProvider injectFirst>
      <CssBaseline enableColorScheme />
      <Header />
      <Box sx={{ display: 'flex' }}>
        <SideMenu />
        <Box>{children}</Box>
      </Box>
    </StyledEngineProvider>
  );
}
