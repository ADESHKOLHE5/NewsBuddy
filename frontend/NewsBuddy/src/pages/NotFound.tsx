import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
  return (
    <Box sx={{ textAlign: "center", py: { xs: 6, md: 10 } }}>
      <Typography
        variant="h1"
        sx={{ fontSize: { xs: 72, md: 120 }, color: "primary.main", lineHeight: 1 }}
      >
        404
      </Typography>

      <Typography variant="h5" component="h2" sx={{ mt: 2 }}>
        This page could not be found
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        The link may be broken, or the page may have been moved.
      </Typography>

      <Button component={RouterLink} to="/" variant="contained" size="large">
        Back to home
      </Button>
    </Box>
  );
}