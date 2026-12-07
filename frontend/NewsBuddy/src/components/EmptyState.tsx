import { Box, Typography } from "@mui/material";

interface Props {
  title: string;
  message?: string;
}

export default function EmptyState({ title, message }: Props) {
  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <Typography variant="h6">{title}</Typography>
      {message && <Typography color="text.secondary">{message}</Typography>}
    </Box>
  );
}