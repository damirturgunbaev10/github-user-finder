import { useMemo, useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import {
  Box,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
  Skeleton,
  Alert,
  useTheme
} from '@mui/material';
import { buildTheme } from './theme';
import { GitHubProvider, useGitHub } from './context/GitHubContext';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import AboutTab from './components/AboutTab';
import ThemeToggle from './components/ThemeToggle';

function ResultArea() {
  const theme = useTheme();
  const { userData, repos, loading, error, fromCache, username } = useGitHub();
  const [tab, setTab] = useState('repos');

  if (loading) {
    return (
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={160} />
        <Skeleton variant="rounded" height={220} />
      </Stack>
    );
  }

  if (error) {
    return (
      <Alert severity="error" variant="outlined">
        {error}
      </Alert>
    );
  }

  if (!userData) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography
          variant="body2"
          sx={{ fontFamily: '"JetBrains Mono", monospace', color: theme.custom.inkMuted }}
        >
          {username ? 'Nothing found yet.' : 'Enter a username above to pull up their card.'}
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      <ProfileCard user={userData} fromCache={fromCache} />

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          minHeight: 36,
          '& .MuiTab-root': {
            fontFamily: '"JetBrains Mono", monospace',
            minHeight: 36,
            textTransform: 'lowercase'
          }
        }}
      >
        <Tab value="repos" label={`repositories (${repos.length})`} />
        <Tab value="about" label="about" />
      </Tabs>

      {tab === 'repos' ? <RepoList repos={repos} /> : <AboutTab user={userData} />}
    </Stack>
  );
}

function AppShell() {
  const [mode, setMode] = useState('light');
  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            sx={{ mb: 4 }}
          >
            <Box>
              <Typography variant="h5">octolookup</Typography>
              <Typography
                variant="caption"
                sx={{ color: theme.custom.inkMuted, fontFamily: '"JetBrains Mono", monospace' }}
              >
                a small, honest GitHub profile card
              </Typography>
            </Box>
            <ThemeToggle mode={mode} onToggle={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))} />
          </Stack>

          <Stack spacing={3}>
            <SearchBar />
            <ResultArea />
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <GitHubProvider>
      <AppShell />
    </GitHubProvider>
  );
}
