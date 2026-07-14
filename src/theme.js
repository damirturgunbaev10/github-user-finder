import { createTheme } from "@mui/material/styles";

const tokens = {
  light: {
    bg: "#F4F5F7",
    surface: "#FFFFFF",
    ink: "#14161C",
    inkMuted: "#5B6472",
    accent: "#0E7C7B",
    accentSoft: "#E4F3F2",
    amber: "#C97A1A",
    border: "#D8DCE2",
    danger: "#B3261E",
  },
  dark: {
    bg: "#12141A",
    surface: "#1A1D24",
    ink: "#EDEFF3",
    inkMuted: "#9AA3AF",
    accent: "#3FCFCE",
    accentSoft: "#16302F",
    amber: "#E4A54B",
    border: "#2B2F38",
    danger: "#E5847C",
  },
};

export function buildTheme(mode) {
  const t = tokens[mode];
  return createTheme({
    palette: {
      mode,
      background: { default: t.bg, paper: t.surface },
      text: { primary: t.ink, secondary: t.inkMuted },
      primary: { main: t.accent },
      warning: { main: t.amber },
      error: { main: t.danger },
      divider: t.border,
    },
    custom: t,
    typography: {
      fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
      h1: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 },
      h2: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 },
      h5: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 },
      h6: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundImage: "none",
            border: `1px solid ${theme.custom.border}`,
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 8 },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 500 },
        },
      },
    },
  });
}
