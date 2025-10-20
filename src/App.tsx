import { ThemeProvider, CssBaseline, Container } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import theme from "./app/theme";
import { router } from "./app/router";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container
        maxWidth={false}
        disableGutters
        className="min-h-screen bg-white">
        <RouterProvider router={router} />
      </Container>
    </ThemeProvider>
  );
}
