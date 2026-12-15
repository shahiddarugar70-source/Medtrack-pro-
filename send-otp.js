const crypto = require("crypto");

const SECRET = process.env.OTP_SECRET || "medtrack-pro-otp-hmac-secret-2026";
const OTP_TTL_MS = 180 * 1000; // 3 minutes

function signToken(phone, otp, expiresAt) {
  const payload = `${phone}|${otp}|${expiresAt}`;
  const sig = crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
  return Buffer.from(`${expiresAt}.${sig}`).toString("base64url");
}

async function sendViaTwilio(phone10, otp) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!sid || !token || !from) return null;

  const auth = Buffer.from(`${sid}:${token}`).toString("base64");
  const body = new URLSearchParams({
    To: `+91${phone10}`,
    From: from,
    Body: `MedTrack Pro: Your 6-digit login OTP is ${otp}. Valid for 3 minutes. Do not share this code.`
  });

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: body.toString()
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Twilio SMS failed (${res.status}): ${txt}`);
  }
  return { provider: "Twilio" };
}

async function sendViaFast2SMS(phone10, otp) {
  const apiKey = process.env.FAST2SMS_API_KEY;
  if (!apiKey) return null;

  const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
    method: "POST",
    headers: {
      authorization: apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      route: "otp",
      variables_values: otp,
      numbers: phone10
    })
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Fast2SMS failed (${res.status}): ${txt}`);
  }
  return { provider: "Fast2SMS" };
}

async function sendViaMSG91(phone10, otp) {
  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID;
  if (!authKey || !templateId) return null;

  const url = `https://control.msg91.com/api/v5/otp?template_id=${encodeURIComponent(templateId)}&mobile=91${phone10}&otp=${otp}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { authkey: authKey }
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`MSG91 failed (${res.status}): ${txt}`);
  }
  return { provider: "MSG91" };
}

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

    if (phone10.length !== 10) {
      return res.status(400).json({ error: "Please provide a valid 10-digit Indian mobile number." });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const expiresAt = Date.now() + OTP_TTL_MS;
    const token = signToken(phone10, otp, expiresAt);

    // Automatically use whichever SMS provider is configured in Vercel Environment Variables
    let delivery = null;
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER) {
      delivery = await sendViaTwilio(phone10, otp);
    } else if (process.env.FAST2SMS_API_KEY) {
      delivery = await sendViaFast2SMS(phone10, otp);
    } else if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) {
      delivery = await sendViaMSG91(phone10, otp);
    }

    if (delivery) {
      return res.status(200).json({
        success: true,
        mode: "live_sms",
        provider: delivery.provider,
        token,
        expiresAt,
        message: `Real SMS OTP sent to +91 XXXXXX${phone10.slice(-4)} via ${delivery.provider}.`
      });
    }

    // Automatic Instant Demo Mode when no SMS API key is set in Vercel yet
    return res.status(200).json({
      success: true,
      mode: "server_demo",
      provider: "Vercel Auto-OTP",
      token,
      expiresAt,
      demoOtp: otp,
      message: `Instant OTP generated for +91 XXXXXX${phone10.slice(-4)}.`
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to send OTP." });
  }
};
