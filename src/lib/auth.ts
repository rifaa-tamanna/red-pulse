import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL;
if (!mongoUri) {
  throw new Error("MONGODB_URI environment variable is not configured.");
}

const client = new MongoClient(mongoUri, {
  serverSelectionTimeoutMS: 5000,
});

const db = client.db(process.env.MONGODB_DB_NAME || "red-pulse");

const matches = (
  isValid: (value: string) => boolean,
  message: string,
) => ({
  "~standard": {
    version: 1 as const,
    vendor: "redpulse",
    validate: (value: unknown) =>
      typeof value === "string" && isValid(value)
        ? { value }
        : { issues: [{ message }] },
  },
});

const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

const trustedOrigins = Array.from(
  new Set(
    [process.env.BETTER_AUTH_URL, process.env.NEXT_PUBLIC_APP_URL]
      .flatMap((origin) => (origin ? origin.split(",") : []))
      .map((origin) => origin.trim().replace(/\/+$/, ""))
      .filter(Boolean),
  ),
);

export const auth = betterAuth({
  trustedOrigins,

  // Email and Password Authentication
  emailAndPassword: {
    enabled: true,
  },

  // Google Authentication
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // User Additional Fields
  user: {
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

      // Default role: donor
      // Admin and volunteer roles are assigned manually.
      role: {
        type: "string",
        required: false,
        defaultValue: "donor",
        input: false,
      },

      // Default user status: active
      // Only admin can change the status.
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
        input: false,
      },
    },
  },

  // MongoDB Database
  database: mongodbAdapter(db, {
    client,
  }),
});


