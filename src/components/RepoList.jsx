import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Grid, Typography, useTheme } from "@mui/material";
import RepoCard from "./RepoCard";

const BATCH_SIZE = 9;

export default function RepoList({ repos }) {
  const theme = useTheme();
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const sentinelRef = useRef(null);

  const sorted = useMemo(
    () => [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count),
    [repos],
  );

  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [repos]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((c) => Math.min(c + BATCH_SIZE, sorted.length));
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [sorted.length]);

  if (repos.length === 0) {
    return (
      <Typography
        variant="body2"
        sx={{ color: theme.custom.inkMuted, py: 4, textAlign: "center" }}
      >
        No public repositories to show.
      </Typography>
    );
  }

  const visible = sorted.slice(0, visibleCount);

  return (
    <Box>
      <Grid container spacing={2}>
        {visible.map((repo) => (
          <Grid item xs={12} sm={6} md={4} key={repo.id}>
            <RepoCard repo={repo} />
          </Grid>
        ))}
      </Grid>
      {visibleCount < sorted.length && (
        <Box ref={sentinelRef} sx={{ height: 40 }} />
      )}
    </Box>
  );
}
