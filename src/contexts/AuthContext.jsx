import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getAccessToken,
  getUserLoggedIn,
  login as apiLogin,
  putAccessToken,
  register as apiRegister,
  removeAccessToken,
} from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      return;
    }
    const res = await getUserLoggedIn();
    if (res.status === "success" && res.data) {
      setUser(res.data);
    } else {
      removeAccessToken();
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await refreshUser();
      if (!cancelled) setInitializing(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshUser]);

  const login = useCallback(
    async ({ email, password }) => {
      const res = await apiLogin({ email, password });
      if (res.status === "success" && res.data?.accessToken) {
        putAccessToken(res.data.accessToken);
        await refreshUser();
        return { success: true };
      }
      return {
        success: false,
        message: res.message || "Login failed",
      };
    },
    [refreshUser],
  );

  const register = useCallback(async ({ name, email, password }) => {
    const res = await apiRegister({ name, email, password });
    if (res.status === "success") {
      return { success: true };
    }
    return {
      success: false,
      message: res.message || "Register failed",
    };
  }, []);

  const logout = useCallback(() => {
    removeAccessToken();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      initializing,
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, initializing, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
