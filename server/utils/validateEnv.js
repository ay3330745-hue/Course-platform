// Checks that the env vars the server truly cannot run without are present,
// and fails fast with a clear message at startup instead of a confusing
// crash (or silent wrong behavior) the first time a request needs one of
// them. RAZORPAY_* are intentionally NOT in this list - payments are an
// optional feature (see paymentController.js), so a missing Razorpay key
// should only fail payment requests, not stop the whole server from
// starting.
const REQUIRED_ENV_VARS = ["MONGO_URI", "JWT_SECRET"];

export const validateEnv = () => {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error(
      `\n❌ Missing required environment variable(s): ${missing.join(", ")}`
    );
    console.error("   Add them to server/.env (see server/.env.example) and restart.\n");
    process.exit(1);
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.warn(
      "⚠️  RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET not set - payment routes will return a clear error until these are added to server/.env"
    );
  }
};

export default validateEnv;
