import { Box, Chip } from "@mui/material";
import type { Category } from "../types/news";

interface Props {
  categories: Category[];
  selectedId?: number;
  onSelect: (id?: number) => void;
}

export default function CategoryChips({ categories, selectedId, onSelect }: Props) {
  return (
    <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 2 }}>
      <Chip
        label="All"
        clickable
        color={selectedId === undefined ? "primary" : "default"}
        onClick={() => onSelect(undefined)}
      />
      {categories.map((c) => (
        <Chip
          key={c.id}
          label={c.name}
          clickable
          color={selectedId === c.id ? "primary" : "default"}
          onClick={() => onSelect(c.id)}
        />
      ))}
    </Box>
  );
}