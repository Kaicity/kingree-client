"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-roboto), sans-serif",
    h1: { fontFamily: "Playfair Display, serif", fontWeight: 600 },
    h2: { fontFamily: "Playfair Display, serif" },
    button: {
      textTransform: "none",
      fontWeight: 400,
    },
  },

  palette: {
    mode: "light",
    primary: {
      main: "#D4AF37",
    },

    secondary: {
      main: "#FFD1DC",
    },
  },
});

export default theme;
