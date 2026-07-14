import {
  Avatar,
  Box,
  Link,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import NorthEastRoundedIcon from "@mui/icons-material/NorthEastRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";

function StatRow({ label, value, theme }) {
  return (
    <Stack direction="row" justifyContent="space-between" sx={{ py: 0.4 }}>
      <Typography
        variant="body2"
        sx={{
          fontFamily: '"JetBrains Mono", monospace',
          color: theme.custom.inkMuted,
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontFamily: '"JetBrains Mono", monospace',
          fontWeight: 600,
          color: theme.custom.ink,
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

export default function ProfileCard({ user, fromCache }) {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        p: 3,
        overflow: "visible",
        borderStyle: "dashed",
        borderWidth: 1.5,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -14,
          right: 20,
          transform: "rotate(6deg)",
          border: `2px solid ${theme.custom.accent}`,
          color: theme.custom.accent,
          borderRadius: "999px",
          px: 1.5,
          py: 0.25,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: "0.65rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          bgcolor: theme.custom.surface,
        }}
      >
        {fromCache ? "CACHED · OK" : "VERIFIED · LIVE"}
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2.5}
        alignItems={{ sm: "flex-start" }}
      >
        <Avatar
          src={user.avatar_url}
          alt={user.login}
          sx={{
            width: 88,
            height: 88,
            border: `2px solid ${theme.custom.border}`,
          }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
            {user.name || user.login}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: theme.custom.accent,
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            @{user.login}
          </Typography>

          {user.bio && (
            <Typography
              variant="body2"
              sx={{ mt: 1, color: theme.custom.inkMuted }}
            >
              {user.bio}
            </Typography>
          )}

          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{
              mt: 1.5,
              color: theme.custom.inkMuted,
              flexWrap: "wrap",
              rowGap: 0.5,
            }}
          >
            <Stack direction="row" spacing={0.5} alignItems="center">
              <PeopleAltRoundedIcon sx={{ fontSize: 16 }} />
              <Typography
                variant="caption"
                sx={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {user.followers} followers · {user.following} following
              </Typography>
            </Stack>
          </Stack>

          <Link
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{
              mt: 1.5,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: "0.85rem",
              color: theme.custom.accent,
            }}
          >
            view on github <NorthEastRoundedIcon sx={{ fontSize: 14 }} />
          </Link>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", sm: 180 },
            borderLeft: { sm: `1px dashed ${theme.custom.border}` },
            pl: { sm: 2.5 },
            pt: { xs: 2, sm: 0 },
            borderTop: { xs: `1px dashed ${theme.custom.border}`, sm: "none" },
          }}
        >
          <StatRow label="repos" value={user.public_repos} theme={theme} />
          <StatRow label="gists" value={user.public_gists} theme={theme} />
          <StatRow
            label="joined"
            value={new Date(user.created_at).getFullYear()}
            theme={theme}
          />
          {user.location && (
            <StatRow label="loc" value={user.location} theme={theme} />
          )}
        </Box>
      </Stack>
    </Paper>
  );
}
