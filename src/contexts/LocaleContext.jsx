import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const LOCALE_STORAGE_KEY = "locale";

const translations = {
  id: {
    appTitle: "Aplikasi Catatan",
    login: "Masuk",
    register: "Daftar",
    logout: "Keluar",
    email: "Email",
    password: "Kata sandi",
    name: "Nama",
    confirmPassword: "Konfirmasi kata sandi",
    haveAccount: "Sudah punya akun?",
    noAccount: "Belum punya akun?",
    home: "Beranda",
    activeNotes: "Catatan aktif",
    archivedNotes: "Catatan terarsip",
    addNote: "Tambah catatan",
    title: "Judul",
    body: "Isi catatan",
    save: "Simpan",
    delete: "Hapus",
    archive: "Arsipkan",
    unarchive: "Batalkan arsip",
    back: "Kembali",
    loading: "Memuat…",
    emptyNotes: "Belum ada catatan.",
    emptyArchived: "Tidak ada catatan terarsip.",
    userLabel: "Pengguna",
    themeLight: "Tema terang",
    themeDark: "Tema gelap",
    toggleTheme: "Ubah tema",
    language: "Bahasa",
    langId: "Indonesia",
    langEn: "English",
    loginTitle: "Masuk ke akun",
    registerTitle: "Buat akun baru",
    noteDetail: "Detail catatan",
    createdAt: "Dibuat",
    confirmDelete: "Hapus catatan ini?",
    error: "Terjadi kesalahan",
    passwordMismatch: "Kata sandi tidak cocok",
    passwordMin: "Kata sandi minimal 6 karakter",
    required: "Wajib diisi",
    searchPlaceholder: "Cari catatan…",
    noSearchResults: "Tidak ada catatan yang cocok dengan pencarian.",
  },
  en: {
    appTitle: "Notes App",
    login: "Log in",
    register: "Sign up",
    logout: "Log out",
    email: "Email",
    password: "Password",
    name: "Name",
    confirmPassword: "Confirm password",
    haveAccount: "Already have an account?",
    noAccount: "No account yet?",
    home: "Home",
    activeNotes: "Active notes",
    archivedNotes: "Archived notes",
    addNote: "Add note",
    title: "Title",
    body: "Body",
    save: "Save",
    delete: "Delete",
    archive: "Archive",
    unarchive: "Unarchive",
    back: "Back",
    loading: "Loading…",
    emptyNotes: "No notes yet.",
    emptyArchived: "No archived notes.",
    userLabel: "User",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    toggleTheme: "Toggle theme",
    language: "Language",
    langId: "Indonesia",
    langEn: "English",
    loginTitle: "Sign in",
    registerTitle: "Create account",
    noteDetail: "Note detail",
    createdAt: "Created",
    confirmDelete: "Delete this note?",
    error: "Something went wrong",
    passwordMismatch: "Passwords do not match",
    passwordMin: "Password must be at least 6 characters",
    required: "Required",
    searchPlaceholder: "Search notes…",
    noSearchResults: "No notes match your search.",
  },
};

const LocaleContext = createContext(null);

function getInitialLocale() {
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "id" || stored === "en") return stored;
  return "id";
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale);

  const setLocale = useCallback((next) => {
    setLocaleState(next);
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((l) => {
      const next = l === "id" ? "en" : "id";
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key) => translations[locale][key] ?? key,
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, t }),
    [locale, setLocale, toggleLocale, t],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
