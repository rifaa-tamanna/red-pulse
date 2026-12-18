import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

/**
 * MongoDB connection.
 * Uses MONGODB_URI when set (see .env), otherwise falls back to a
 * local development database.
 */
const mongoUri =
  process.env.MONGODB_URI ||
  process.env.DATABASE_URL ||
  "mongodb://localhost:27017";

const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });
const db = client.db(process.env.MONGODB_DB_NAME || "red-pulse");

/**
 * Builds a synchronous Standard Schema validator used by the
 * additional user fields below (runs server-side on every sign-up).
 */
const matches = (isValid: (value: string) => boolean, message: string) => ({
  "~standard": {
    version: 1 as const,
    vendor: "redpulse",
    validate: (value: unknown) =>
      typeof value === "string" && isValid(value)
        ? { value }
        : { issues: [{ message }] },
  },
});

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

/**
 * Roles a user may assign to themselves during public sign-up.
 * Admin is deliberately NOT included — admin accounts are created and
 * assigned securely by the RedPulse team only. The validator below
 * rejects any other value, even if sent directly to the API.
 */
const PUBLIC_ROLES = ["donor", "volunteer"];

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    /**
     * Profile data collected by the RedPulse register form.
     * Fields are optional (with defaults) so social (Google) sign-ups
     * remain valid, while the register form requires them client-side.
     */
    additionalFields: {
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
        validator: {
          input: matches(
            (value) => /^(?:\+?880|0)1[3-9]\d{8}$/.test(value),
            "Please enter a valid Bangladeshi phone number",
          ),
        },
      },
      bloodGroup: {
        type: "string",
        required: false,
        defaultValue: "",
        validator: {
          input: matches(
            (value) => BLOOD_GROUPS.includes(value),
            "Please select a valid blood group",
          ),
        },
      },
      district: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      upazila: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      role: {
        type: "string",
        required: false,
        defaultValue: "donor",
        validator: {
          input: matches(
            (value) => PUBLIC_ROLES.includes(value),
            "Admin accounts can only be created by the RedPulse team",
          ),
        },
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
