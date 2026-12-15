const crypto = require("crypto");

const SECRET = process.env.OTP_SECRET || "medtrack-pro-otp-hmac-secret-2026";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const digits = String(body.phone || "").replace(/\D/g, "");
    const phone10 = digits.length > 10 ? digits.slice(-10) : digits;
    const otp = String(body.otp || "").trim();
    const token = String(body.token || "").trim();

    if (phone10.length !== 10 || !/^[0-9]{6}$/.test(otp) || !token) {
      return res.status(400).json({ valid: false, error: "Invalid phone, OTP, or session token." });
    }

    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [expStr, sig] = decoded.split(".");
    const expiresAt = Number(expStr);

    if (!expiresAt || !sig || Date.now() > expiresAt) {
      return res.status(400).json({ valid: false, error: "OTP has expired. Please click Resend OTP." });
    }

    const expectedSig = crypto
      .createHmac("sha256", SECRET)
      .update(`${phone10}|${otp}|${expiresAt}`)
      .digest("hex");

    const sigBuf = Buffer.from(sig, "hex");
    const expBuf = Buffer.from(expectedSig, "hex");

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return res.status(400).json({ valid: false, error: "Incorrect 6-digit OTP code. Please try again." });
    }

    return res.status(200).json({ valid: true, phone: phone10 });
  } catch (err) {
    return res.status(500).json({ valid: false, error: "Verification failed. Please request a new OTP." });
  }
};
