import type { DataWindowOpt, FeatureGroupOpt } from "@/apis";
import type { AppLanguage } from "@/i18n/i18n";

export const themes = ["light", "dark", "system"] as const;
export type Theme = (typeof themes)[number];
export const defaultTheme: Theme = "system";

const localStorageKey = "copernicus";
const maxRecords = 3;

type SearchRecord = {
  symbol: string;
  window: DataWindowOpt;
  group: FeatureGroupOpt;
};

type Preference = {
  language: AppLanguage;
  theme: Theme;
};

const readLocalStorage = () => {
  const localData = localStorage.getItem(localStorageKey);
  const storage = localData ? JSON.parse(localData) : undefined;
  return storage;
};

const addSearchHistory = (
  symbol: string,
  window: DataWindowOpt,
  group: FeatureGroupOpt,
) => {
  const newRecord: SearchRecord = { symbol, window, group };
  const storage = readLocalStorage();
  if (storage === undefined) {
    localStorage.setItem(localStorageKey, JSON.stringify({ records: [newRecord] }));
    return;
  }
  let currRecords = (storage.records || []) as SearchRecord[];
  currRecords = currRecords.filter((record) => record.symbol !== symbol);
  currRecords.push(newRecord);
  if (currRecords.length > maxRecords) {
    currRecords = currRecords.slice(-maxRecords);
  }
  localStorage.setItem(
    localStorageKey,
    JSON.stringify({ ...storage, records: currRecords }),
  );
};

const readLastSearch = () => {
  const storage = readLocalStorage();
  if (!storage || !storage.records || storage.records.length === 0) return undefined;
  const record = storage.records.pop() as SearchRecord;
  localStorage.setItem(localStorageKey, JSON.stringify({ ...storage }));
  return record;
};

export const readPreference = () => {
  const storage = readLocalStorage();
  if (!storage || !storage.preference) return undefined;
  const preference = storage.preference as Preference;
  return preference;
};

const setLanguagePreference = (language: string) => {
  const storage = readLocalStorage();
  const preference =
    storage && storage.preference
      ? { ...storage.preference, language }
      : ({ language } as Preference);
  localStorage.setItem(localStorageKey, JSON.stringify({ ...storage, preference }));
};

export const loadTheme = () => {
  const preference = readPreference();
  return preference?.theme;
};

export const setStorageTheme = (theme: Theme) => {
  const storage = readLocalStorage();
  const preference =
    storage && storage.preference
      ? { ...storage.preference, theme }
      : ({ theme } as Preference);
  localStorage.setItem(localStorageKey, JSON.stringify({ ...storage, preference }));
};

export const setHTMLTheme = (theme: Theme) => {
  const root = window.document.documentElement;
  root.classList.remove("dark", "light");
  if (theme === "system") {
    const systemColorScheme = window.matchMedia("(prefers-color-scheme:dark)");
    const systemTheme = systemColorScheme.matches ? "dark" : "light";
    root.classList.add(systemTheme);
  } else {
    root.classList.add(theme);
  }
};

export const updateTheme = (theme: Theme) => {
  setStorageTheme(theme);
  setHTMLTheme(theme);
};

export type { SearchRecord };
export { maxRecords, addSearchHistory, readLastSearch, setLanguagePreference };
