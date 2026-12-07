import { TextField, type TextFieldProps } from "@mui/material";

export default function Input(props: TextFieldProps) {
  return <TextField fullWidth size="small" margin="normal" {...props} />;
}