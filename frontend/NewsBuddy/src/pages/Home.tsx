import { useState } from "react";
import { Box } from "@mui/material";
import CategoryChips from "../components/CategoryChips";
import NewsCard from "../components/NewsCard";
import EmptyState from "../components/EmptyState";
import { categories, news } from "../data/dummyNews";

export default function Home() {
  const [selected, setSelected] = useState<number | undefined>(undefined);

  // show all news, or only the selected category
  const visible = selected === undefined ? news : news.filter((n) => n.categoryId === selected);

  const [hero, ...rest] = visible;

  return (
    <>
      <CategoryChips categories={categories} selectedId={selected} onSelect={setSelected} />

      {!hero ? (
        <EmptyState title="No news yet" message="Nothing in this category." />
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          }}
        >
          <NewsCard article={hero} variant="hero" />
          {rest.map((n) => (
            <NewsCard key={n.id} article={n} />
          ))}
        </Box>
      )}
    </>
  );
}