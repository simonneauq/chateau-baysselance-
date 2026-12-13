"use client";

import { Link, usePathname } from "@/i18n/navigation";

// Nom de chaque langue écrit dans cette langue (attribut lang assorti), et
// libellé accessible qui commence par le texte visible.
const LANGUAGES = {
  fr: { name: "Français", label: "Français : lire cette page en français" },
  en: { name: "English", label: "English: read this page in English" },
} as const;

/**
 * Lien discret vers la même page dans l'autre langue (pied de page).
 * Simple lien vers l'autre préfixe (/fr <-> /en) : aucun cookie n'est posé
 * (localeCookie: false), la langue automatique reste valable pour les
 * adresses sans préfixe.
 */
export default function LanguageLink({ locale }: { locale: string }) {
  // Chemin sans le préfixe de langue (ex. "/vins").
  const pathname = usePathname();
  const otherLocale = locale === "fr" ? "en" : "fr";
  const other = LANGUAGES[otherLocale];

  return (
    <Link
      href={pathname}
      locale={otherLocale}
      lang={otherLocale}
      hrefLang={otherLocale}
      aria-label={other.label}
      // Zone tactile de 44 px de haut sur mobile ; compacte sur ordinateur.
      className="inline-flex min-h-[44px] items-center px-2 tracking-wide hover:text-white transition-colors md:min-h-0"
    >
      {other.name}
    </Link>
  );
}
