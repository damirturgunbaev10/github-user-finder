# octolookup — GitHub User Finder

A small React + MUI app that looks up a GitHub username and shows their profile
card and public repositories.

## Running it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

**Requirements:** Node.js 18+ and npm.

No API key is required — the app calls GitHub's public REST API directly
(`api.github.com`), which is unauthenticated and rate-limited to **60
requests/hour per IP** (shared across everyone on that IP/network). If you hit
`"API rate limit exceeded"` while testing, either wait for the hourly reset,
or add a personal token for a much higher limit:

1. Copy `.env.example` to a new file named `.env` in the project root.
2. Go to https://github.com/settings/tokens → **"Generate new token (classic)"**
   (no scopes/checkboxes need to be checked, since this only reads public data).
3. Paste the token into `.env`:
   ```
   VITE_GITHUB_TOKEN=your_token_here
   ```
4. Restart `npm run dev`.

This raises the limit to 5000 requests/hour. **Never commit `.env` or share
your token** — it's already excluded via `.gitignore`.

## How it's built

- **React (Hooks)** — functional components throughout, no class components.
- **State management: Context API** — `src/context/GitHubContext.jsx` holds
  `userData`, `repos`, `loading`, and `error` in a `useReducer` store, exposed
  via a `useGitHub()` hook. Chosen over Redux Toolkit since the state shape is
  small and doesn't need middleware, dev tools, or cross-slice logic.
- **MUI** — Card/Paper, Avatar, Tabs, Grid, Chip, Skeleton, Alert.
- **API calls** — native `fetch`, no axios dependency needed for two GET
  requests.

## Project structure

```
src/
  components/
    SearchBar.jsx       search input with debounce
    ProfileCard.jsx      profile card (avatar, bio, stats)
    RepoList.jsx          repo grid with infinite scroll
    RepoCard.jsx          single repo tile
    AboutTab.jsx          location / company / links tab
    ThemeToggle.jsx        light/dark switch
  context/
    GitHubContext.jsx     Context + reducer, fetch logic, caching hook-in
  hooks/
    useDebounce.js
  utils/
    cache.js              localStorage read/write with a 5-minute TTL
  theme.js                 MUI theme tokens (light + dark)
  App.jsx
  main.jsx
```

## Extra features implemented (beyond the core spec)

- **Debounced search** — the username input waits 500ms after you stop typing
  before it fires a request, so it doesn't hammer the API on every keystroke.
- **Caching** — results are cached in `localStorage` per username for 5
  minutes, so re-searching a name you just looked up is instant and doesn't
  spend another rate-limit request. A small "CACHED · OK" stamp on the profile
  card shows when you're looking at cached data vs. a fresh fetch.
- **Infinite scroll** — repositories render in batches of 9 (sorted by star
  count) and load more automatically as you scroll, using an
  `IntersectionObserver` rather than a scroll-event listener.
- **Dark/light mode toggle** — switches the full MUI theme, not just colors on
  one component.
- **Responsive layout** — the profile card stacks vertically on narrow
  screens, and the repo grid goes from 3 columns down to 1.

## Not implemented

- Redux Toolkit (Context API was used instead — see rationale above).
- Recharts / Framer Motion (not needed for this scope; could be added for repo
  language breakdowns or page transitions if the app grows).
# github-user-finder
# github-user-finder
