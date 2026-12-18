import { languageList, type AppLanguage } from "@/i18n/i18n";
import { setLanguagePreference } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { SignIn } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/signin")({
  component: SignInPage,
});

type RedirectParam = {
  redirect: string | undefined;
};

function SignInPage() {
  const { i18n } = useTranslation();
  const resolvedLanguage = i18n.resolvedLanguage;
  const { redirect } = Route.useSearch({
    select: (search) => search as RedirectParam,
  });
  const safeRedirect =
    redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
  const setLanguage = (language: AppLanguage) => {
    setLanguagePreference(language);
    i18n.changeLanguage(language);
  };
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <SignIn forceRedirectUrl={safeRedirect} />
      <div className="flex text-[13px] justify-center items-center divide-x divide-solid">
        {Object.entries(languageList).map(([lang, code]) => (
          <button
            key={`signin-lang-${lang}`}
            className={cn(
              "w-18",
              resolvedLanguage === lang
                ? "hover:cursor-default font-bold text-primary"
                : "hover:cursor-pointer hover:underline text-accent-500",
            )}
            onClick={() => resolvedLanguage !== lang && setLanguage(lang as AppLanguage)}
          >
            {code}
          </button>
        ))}
      </div>
    </div>
  );
}
