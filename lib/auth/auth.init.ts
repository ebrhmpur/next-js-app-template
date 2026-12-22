import { betterAuth } from "better-auth";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { database_postgres_pool } from "../database/_database.connection";
import { phoneNumber, username } from "better-auth/plugins";

const auth = betterAuth({
  database: database_postgres_pool,
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
  },
  plugins: [username(), phoneNumber()],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (
        ctx.path !== "/sign-out" &&
        ctx.path !== "/get-session" &&
        ctx.headers?.get("x-internal-key") !== process.env.AUTH_INTERNAL_KEY
      ) {
        throw new APIError("FORBIDDEN", { message: "endpoint not exist" });
      }
    }),
  },
});

export { auth };
