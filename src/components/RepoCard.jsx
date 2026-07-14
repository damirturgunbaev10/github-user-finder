import {
  Box,
  Chip,
  Link,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ForkRightRoundedIcon from "@mui/icons-material/ForkRightRounded";

export default function RepoCard({ repo }) {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "border-color 120ms ease",
        "&:hover": { borderColor: theme.custom.accent },
      }}
    >
      <Link
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        underline="hover"
        sx={{
          fontFamily: '"JetBrains Mono", monospace',
          fontWeight: 600,
          color: theme.custom.ink,
          wordBreak: "break-word",
        }}
      >
        {repo.name}
      </Link>

      <Typography
        variant="body2"
        sx={{
          mt: 0.75,
          color: theme.custom.inkMuted,
          flex: 1,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {repo.description || "No description provided."}
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ mt: 1.5, flexWrap: "wrap", rowGap: 0.5 }}
      >
        {repo.language && (
          <Chip
            size="small"
            label={repo.language}
            sx={{
              bgcolor: theme.custom.accentSoft,
              color: theme.custom.accent,
              height: 22,
            }}
          />
        )}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.4,
            color: theme.custom.amber,
          }}
        >
          <StarRoundedIcon sx={{ fontSize: 16 }} />
          <Typography
            variant="caption"
            sx={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {repo.stargazers_count}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.4,
            color: theme.custom.inkMuted,
          }}
        >
          <ForkRightRoundedIcon sx={{ fontSize: 16 }} />
          <Typography
            variant="caption"
            sx={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {repo.forks_count}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}
