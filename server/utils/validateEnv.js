const REQUIRED_ENV_VARS = ["MONGO_URI", "JWT_SECRET"];

export const validateEnv = (isServerless = false) => {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error(
      `\n❌ Missing required environment variable(s): ${missing.join(", ")}`
    );
    console.error("   Add them to .env (see .env.example) and restart.\n");
    if (!isServerless && process.env.NODE_ENV !== "production") {
      process.exit(1);
    }
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.warn(
      "⚠️  RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET not set - payment routes will return a clear error until these are added to .env"
    );
  }
};

export default validateEnv;
