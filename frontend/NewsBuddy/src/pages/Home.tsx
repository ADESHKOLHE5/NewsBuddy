import { Box, Chip, Card, CardMedia, CardContent, Typography } from "@mui/material";
import type { NewsArticle } from "../types/news";

const topics = ["Technology", "Startups", "Sports", "Entertainment", "Gaming", "Career"];

const mock: NewsArticle[] = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  title: `Example headline number ${i + 1} goes here`,
  description: "Short description",
  sourceName: "Example News",
  articleUrl: "https://example.com",
  imageUrl: `https://picsum.photos/seed/${i + 10}/800/500`,
  publishedAt: "2026-12-06T09:00:00",
}));

export default function Home() {
  const [hero, ...rest] = mock;

  return (
    <>
      <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 2 }}>
        {topics.map((t) => (
          <Chip key={t} label={t} clickable variant="outlined" />
        ))}
      </Box>

      <Box sx={{
        display: "grid", gap: 2,
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
      }}>
        {/* Hero card */}
        <Card sx={{
          position: "relative", minHeight: { xs: 260, md: 380 },
          gridColumn: { md: "span 2" }, gridRow: { md: "span 2" },
        }}>
          <CardMedia component="img" image={hero.imageUrl ?? ""} alt=""
            sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <Box sx={{
            position: "absolute", inset: "auto 0 0 0", p: 3, color: "#fff",
            background: "linear-gradient(transparent, rgba(0,0,0,.8))",
          }}>
            <Typography variant="caption" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
              {hero.sourceName}
            </Typography>
            <Typography variant="h4" component="h2">{hero.title}</Typography>
          </Box>
        </Card>

        {/* Normal cards */}
        {rest.map((n) => (
          <Card key={n.id} sx={{ transition: "transform .15s", "&:hover": { transform: "translateY(-3px)" } }}>
            <CardMedia component="img" height="180" image={n.imageUrl ?? ""} alt="" />
            <CardContent>
              <Typography variant="caption" color="primary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                {n.sourceName}
              </Typography>
              <Typography variant="h6" component="h3" sx={{ lineHeight: 1.3 }}>
                {n.title}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </>
  );
}