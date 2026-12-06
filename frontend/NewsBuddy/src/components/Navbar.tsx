import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" elevation={0}
      sx={{ borderBottom: "1px solid #e5e5e5" }}>
      <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto" }}>
       
        <Box component={RouterLink} to="/"
          sx={{ display: "flex", alignItems: "center", gap: 1, flexGrow: 1,
                textDecoration: "none", color: "inherit" }}>

          <Box sx={{ bgcolor: "primary.main", color: "#fff", width: 28, height: 28,
                     borderRadius: 1, display: "grid", placeItems: "center",
                     fontWeight: 700 }}>
                        N
         </Box>
         
          <Typography variant="h6">News Buddy</Typography>
        </Box>
       
        <Button component={RouterLink} to="/dashboard" color="inherit">My Feed</Button>
        <Button component={RouterLink} to="/login" color="inherit">Login</Button>
        <Button component={RouterLink} to="/register" variant="contained">Sign up</Button>
      </Toolbar>
    </AppBar>
  );
}