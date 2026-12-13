import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Liens et chemins qui tiennent compte de la langue (préfixe /fr ou /en).
// Avec `localeCookie: false` dans routing.ts, ces liens ne posent aucun cookie.
export const { Link, usePathname } = createNavigation(routing);
