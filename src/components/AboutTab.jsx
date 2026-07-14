import { Box, Grid, Link, Paper, Typography, useTheme } from "@mui/material";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import TwitterIcon from "@mui/icons-material/AlternateEmailRounded";

function InfoRow({ icon, label, children }) {
  const theme = useTheme();
  if (!children) return null;
  return (
    <Grid container spacing={1} sx={{ py: 0.75 }} alignItems="center">
      <Grid item sx={{ display: "flex", color: theme.custom.inkMuted }}>
        {icon}
      </Grid>
      <Grid item xs>
        <Typography
          variant="caption"
          sx={{ color: theme.custom.inkMuted, display: "block" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body2"
          sx={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          {children}
        </Typography>
      </Grid>
    </Grid>
  );
}

export default function AboutTab({ user }) {
  return (
    <Paper elevation={0} sx={{ p: 3 }}>
      <Box sx={{ maxWidth: 420 }}>
        <InfoRow icon={<PlaceRoundedIcon fontSize="small" />} label="location">
          {user.location}
        </InfoRow>
        <InfoRow
          icon={<BusinessRoundedIcon fontSize="small" />}
          label="company"
        >
          {user.company}
        </InfoRow>
        <InfoRow icon={<LinkRoundedIcon fontSize="small" />} label="website">
          {user.blog ? (
            <Link
              href={
                user.blog.startsWith("http")
                  ? user.blog
                  : `https://${user.blog}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {user.blog}
            </Link>
          ) : null}
        </InfoRow>
        <InfoRow icon={<TwitterIcon fontSize="small" />} label="twitter">
          {user.twitter_username ? `@${user.twitter_username}` : null}
        </InfoRow>
      </Box>
    </Paper>
  );
}
