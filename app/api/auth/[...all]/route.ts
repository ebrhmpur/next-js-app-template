import { auth } from "@/lib/auth/auth.init";
import { toNextJsHandler } from "better-auth/next-js";

const { POST, GET } = toNextJsHandler(auth);

export { POST, GET };
