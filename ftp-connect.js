import * as ftp from "basic-ftp";
import dotenv from "dotenv";

dotenv.config();

// Explicit FTPS (AUTH TLS) with certificate verification. Plain FTP is never allowed.
// If the certificate is issued for a different hostname than FTP_HOST,
// set FTP_TLS_SERVERNAME to that name instead of disabling verification.
export async function connectSecure({ verbose = false } = {}) {
  const host = process.env.FTP_HOST;
  const user = process.env.FTP_USER;
  const password = process.env.FTP_PASSWORD;

  if (!host || !user || !password) {
    throw new Error("Missing FTP_HOST, FTP_USER or FTP_PASSWORD in .env");
  }
  if (["false", "0"].includes(process.env.FTP_SECURE)) {
    throw new Error("FTP_SECURE=false is no longer supported; FTPS is mandatory");
  }

  const client = new ftp.Client();
  client.ftp.verbose = verbose;
  await client.access({
    host,
    port: Number(process.env.FTP_PORT) || 21,
    user,
    password,
    secure: true,
    secureOptions: {
      rejectUnauthorized: true,
      servername: process.env.FTP_TLS_SERVERNAME || host,
      minVersion: "TLSv1.2",
    },
  });
  return client;
}
