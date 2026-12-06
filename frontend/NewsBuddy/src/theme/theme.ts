import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#e63b2e" },
    background: { default: "#f6f5f3" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: { fontFamily: "Georgia, serif", fontWeight: 700 },
    h2: { fontFamily: "Georgia, serif", fontWeight: 700 },
    h3: { fontFamily: "Georgia, serif", fontWeight: 700 },
    h5: { fontFamily: "Georgia, serif", fontWeight: 700 },
    h6: { fontFamily: "Georgia, serif", fontWeight: 700 },
  },
  components: {
    MuiButton: { styleOverrides: 
        { root: 
            { textTransform: "none", 
                borderRadius: 999 } 
            } 
         },
  },
});

export default theme;