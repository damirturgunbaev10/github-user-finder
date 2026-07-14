import { useEffect, useRef, useState } from "react";
import { Box, InputBase, Paper, Typography, useTheme } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useDebounce } from "../hooks/useDebounce";
import { useGitHub } from "../context/GitHubContext";

export default function SearchBar() {
  const theme = useTheme();
  const [value, setValue] = useState("");
  const debounced = useDebounce(value, 500);
  const { fetchUser } = useGitHub();
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    fetchUser(debounced);
  }, [debounced, fetchUser]);

  return (
    <Box>
      <Typography
        variant="caption"
        sx={{
          fontFamily: '"JetBrains Mono", monospace',
          color: theme.custom.inkMuted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        lookup / username
      </Typography>
      <Paper
        elevation={0}
        sx={{
          mt: 0.75,
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 1,
          borderColor: theme.custom.border,
          "&:focus-within": {
            borderColor: theme.custom.accent,
            boxShadow: `0 0 0 3px ${theme.custom.accentSoft}`,
          },
        }}
      >
        <SearchRoundedIcon
          sx={{ color: theme.custom.inkMuted }}
          fontSize="small"
        />
        <InputBase
          placeholder="e.g. torvalds, gaearon, sindresorhus…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          fullWidth
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: "0.95rem",
          }}
          inputProps={{ "aria-label": "GitHub username" }}
        />
      </Paper>
    </Box>
  );
}
