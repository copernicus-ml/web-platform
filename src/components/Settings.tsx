import {
  defaultTheme,
  loadTheme,
  setLanguagePreference,
  themes,
  updateTheme,
  type Theme,
} from "@/lib/storage";
import { MenuBody, MenuItem, MenuRoot, MenuTrigger } from "./ui/Menu";
import { useTranslation } from "react-i18next";
import { languageList, type AppLanguage } from "@/i18n/i18n";
import { cn } from "@/lib/utils";
import ExitIcon from "./icons/ExitIcon";
import { SignOutButton } from "@clerk/react";
import { useState } from "react";

export default function Settings({ children }: React.PropsWithChildren) {
  const { i18n, t } = useTranslation("ui");
  const activeLanguage = i18n.resolvedLanguage;
  const selectLanguage = async (language: AppLanguage) => {
    await i18n.changeLanguage(language);
    setLanguagePreference(language);
  };
  const currTheme = loadTheme();
  const [theme, setTheme] = useState<Theme>(currTheme ? currTheme : defaultTheme);
  const changeTheme = (newTheme: Theme) => {
    updateTheme(newTheme);
    setTheme(newTheme);
  };

  return (
    <MenuRoot>
      <MenuTrigger>{children}</MenuTrigger>
      <MenuBody className="px-3 md:px-5 py-3 flex flex-col gap-3 text-xs w-64">
        {/* Language section */}
        <MenuItem className="flex flex-col gap-2 focus:outline-0" closeOnClick={false}>
          <p className="text-accent-500">{t("language")}</p>
          <section className="flex border border-dashed border-frame divide-x">
            {Object.entries(languageList).map(([langCode, langName]) => (
              <button
                key={`lang-${langCode}`}
                className={cn(
                  "text-center py-1 flex-1",
                  activeLanguage === langCode
                    ? "bg-primary text-background hover:cursor-default"
                    : "hover:bg-accent-200",
                )}
                disabled={activeLanguage === langCode}
                onClick={() => selectLanguage(langCode as AppLanguage)}
              >
                {langName}
              </button>
            ))}
          </section>
        </MenuItem>
        {/* Theme section */}
        <MenuItem className="flex flex-col gap-2 focus:outline-0" closeOnClick={false}>
          <p className="text-accent-500">{t("theme")}</p>
          <section className="flex border border-dashed border-frame divide-x">
            {themes.map((themeOpt) => (
              <button
                key={`theme-${themeOpt}`}
                className={cn(
                  "text-center py-1 flex-1",
                  themeOpt === theme
                    ? "bg-primary text-background hover:cursor-default"
                    : "hover:bg-accent-200",
                )}
                disabled={themeOpt === theme}
                onClick={() => changeTheme(themeOpt)}
              >
                {t(themeOpt)}
              </button>
            ))}
          </section>
        </MenuItem>
        {/* Signout */}
        <MenuItem className="mt-2">
          <SignOutButton>
            <button
              className={
                "py-1 flex justify-center items-center gap-2 w-full text-center text-red hover:bg-red border-red border hover:text-background transition-color duration-100"
              }
            >
              <ExitIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
              <p>{t("signout")}</p>
            </button>
          </SignOutButton>
        </MenuItem>
      </MenuBody>
    </MenuRoot>
  );
}
