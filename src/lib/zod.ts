import { z } from "zod/mini";
import en from "zod/v4/locales/en.js";

// Keep the same validation messages as the classic Zod entry point.
z.config(en());

export { z };
