import { Button as MuiButton, CircularProgress, type ButtonProps } from "@mui/material";

interface Props extends ButtonProps {
  loading?: boolean;
}

export default function Button({ loading, children, disabled, ...rest }: Props) {
  return (
    <MuiButton
      variant="contained"
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : undefined}
      {...rest}
    >
      {children}
    </MuiButton>
  );
}