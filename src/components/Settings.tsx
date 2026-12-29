import { setLanguagePreference } from "@/lib/storage";
import { MenuBody, MenuRoot, MenuTrigger } from "./ui/Menu";
import { useTranslation } from "react-i18next";
import { languageList, type AppLanguage } from "@/i18n/i18n";
import { cn } from "@/lib/utils";
import ExitIcon from "./icons/ExitIcon";
import { SignOutButton } from "@clerk/react";

export default function Settings({ children }: React.PropsWithChildren) {
  const { i18n, t } = useTranslation("ui");
  const activeLanguage = i18n.resolvedLanguage;
  const selectLanguage = async (language: AppLanguage) => {
    await i18n.changeLanguage(language);
    setLanguagePreference(language);
  };

  return (
    <MenuRoot>
      <MenuTrigger>{children}</MenuTrigger>
      <MenuBody>
        <div className="px-3 md:px-5 py-3 flex flex-col gap-3 text-xs">
          {/* Language section */}
          <div className="flex flex-col gap-2">
            <p className="text-accent-500">{t("language")}</p>
            <section className="flex border border-dashed border-frame divide-x">
              {Object.entries(languageList).map(([langCode, langName]) => (
                <button
                  key={`lang-${langCode}`}
                  className={cn(
                    "text-center py-1 w-26",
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
          </div>
          {/* Signout */}
          <div className="mt-2">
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
          </div>
        </div>
      </MenuBody>
    </MenuRoot>
  );
}
