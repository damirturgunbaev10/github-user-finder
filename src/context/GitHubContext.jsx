import { createContext, useCallback, useContext, useReducer } from "react";
import { getCached, setCached } from "../utils/cache";

const GitHubContext = createContext(null);

const initialState = {
  username: "",
  userData: null,
  repos: [],
  loading: false,
  error: null,
  fromCache: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
        username: action.username,
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        userData: action.userData,
        repos: action.repos,
        fromCache: action.fromCache,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.error,
        userData: null,
        repos: [],
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function GitHubProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchUser = useCallback(async (username) => {
    const trimmed = username.trim();
    if (!trimmed) {
      dispatch({ type: "RESET" });
      return;
    }

    dispatch({ type: "FETCH_START", username: trimmed });

    const cached = getCached(trimmed);
    if (cached) {
      dispatch({
        type: "FETCH_SUCCESS",
        userData: cached.userData,
        repos: cached.repos,
        fromCache: true,
      });
      return;
    }

    try {
      const token = import.meta.env.VITE_GITHUB_TOKEN;
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${trimmed}`, { headers }),
        fetch(
          `https://api.github.com/users/${trimmed}/repos?per_page=100&sort=updated`,
          { headers },
        ),
      ]);

      if (userRes.status === 404) {
        throw new Error(`No GitHub user found for "${trimmed}"`);
      }
      if (!userRes.ok) {
        throw new Error(
          "GitHub API rate limit reached or unavailable. Try again shortly.",
        );
      }

      const userData = await userRes.json();
      const repos = reposRes.ok ? await reposRes.json() : [];

      setCached(trimmed, { userData, repos });
      dispatch({ type: "FETCH_SUCCESS", userData, repos, fromCache: false });
    } catch (err) {
      dispatch({
        type: "FETCH_ERROR",
        error: err.message || "Something went wrong.",
      });
    }
  }, []);

  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  return (
    <GitHubContext.Provider value={{ ...state, fetchUser, reset }}>
      {children}
    </GitHubContext.Provider>
  );
}

export function useGitHub() {
  const ctx = useContext(GitHubContext);
  if (!ctx) throw new Error("useGitHub must be used within a GitHubProvider");
  return ctx;
}
