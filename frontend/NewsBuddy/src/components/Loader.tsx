import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loader({ text }: { text?: string }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 6, gap: 1 }}>
      <CircularProgress />
      {text && <Typography color="text.secondary">{text}</Typography>}
    </Box>
  );
}