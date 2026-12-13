import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  // Français pour toute langue d'appareil autre que l'anglais (allemand,
  // espagnol, en-têtes absents, robots…).
  defaultLocale: "fr",
  // Sur une adresse sans préfixe ("/", "/vins"…), la langue est choisie d'après
  // l'en-tête Accept-Language du navigateur (anglais -> /en, sinon -> /fr).
  // Les adresses /fr/... et /en/... restent servies telles quelles.
  localeDetection: true,
  // Pas de cookie de langue (NEXT_LOCALE) : il n'y a plus de sélecteur, donc
  // aucun choix du visiteur à mémoriser. Avec ce cookie, ouvrir une fois un lien
  // /fr/... sur un appareil anglais ferait ignorer ensuite la langue de
  // l'appareil. Et le site reste sans aucun cookie (voir page confidentialité).
  localeCookie: false,
});
