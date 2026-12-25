import type { Role } from "../lib/palette";
import { m } from "../paraglide/messages";

export const ROLE_NAMES: Record<Role, () => string> = {
  main: m.role_main,
  accent: m.role_accent,
  light: m.role_light,
  dark: m.role_dark,
};
