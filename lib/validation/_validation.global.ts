import { z } from "zod";

//- sanitize string
const sanitizeString = (v: string) =>
  v
    .normalize("NFKC")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[\u202A-\u202E\u2066-\u2069]/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\u0080-\u009F]/g, "")
    .trim()
    .replace(/\s+/g, " ");

//- super refinement
const SP = (v: z.ZodObject) =>
  v.superRefine((data, ctx) => {
    // add multi-related-field errors
    if (data.name == data.email) {
      ctx.addIssue({
        code: "custom",
        path: ["root"],
        message: "",
      });
    }
  });
