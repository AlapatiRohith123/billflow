const required = ["DATABASE_URL", "REDIS_URL", "CORS_ORIGIN"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

console.log("Required BillFlow environment variables are present.");
