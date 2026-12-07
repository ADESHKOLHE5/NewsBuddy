import { Box, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import type { NewsArticle } from "../types/news";

interface Props {
  article: NewsArticle;
  variant?: "default" | "hero";
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function NewsCard({ article, variant = "default" }: Props) {
  const isHero = variant === "hero";

  return (
    <Card
      sx={{
        position: "relative",
        ...(isHero && {
          minHeight: { xs: 260, md: 380 },
          gridColumn: { md: "span 2" },
          gridRow: { md: "span 2" },
        }),
      }}
    >
      <CardActionArea
        component="a"
        href={article.articleUrl}
        target="_blank"
        rel="noopener noreferrer"
        sx={isHero ? { position: "absolute", inset: 0 } : undefined}
      >
        <Box
          component="img"
          src={article.imageUrl ?? ""}
          alt=""
          sx={{
            width: "100%",
            objectFit: "cover",
            display: "block",
            height: isHero ? "100%" : 180,
          }}
        />

        {isHero ? (
          <Box
            sx={{
              position: "absolute", bottom: 0, left: 0, right: 0, p: 3, color: "#fff",
              background: "linear-gradient(transparent, rgba(0,0,0,.8))",
            }}
          >
            <Typography variant="caption">
              {article.sourceName} · {formatDate(article.publishedAt)}
            </Typography>
            <Typography variant="h4" component="h2">{article.title}</Typography>
          </Box>
        ) : (
          <CardContent>
            <Typography variant="caption" color="primary">
              {article.sourceName} · {formatDate(article.publishedAt)}
            </Typography>
            <Typography variant="h6" component="h3">{article.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {article.description}
            </Typography>
          </CardContent>
        )}
      </CardActionArea>
    </Card>
  );
}