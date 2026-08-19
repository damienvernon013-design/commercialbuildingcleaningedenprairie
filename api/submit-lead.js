const CRM_URL = "https://thequotemasters.com/crm_api/api.php?action=push_lead";

function isValidEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://commercialbuildingcleaningedenprairie.com");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    res.status(500).json({ error: "Server not configured" });
    return;
  }

  const body = req.body || {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!name || (!email && !phone)) {
    res.status(400).json({ error: "Name and either email or phone are required" });
    return;
  }

  if (email && !isValidEmail(email)) {
    res.status(400).json({ error: "Invalid email address" });
    return;
  }

  const nameParts = name.split(/\s+/);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || "";

  const payload = {
    zip: typeof body.zip === "string" ? body.zip.trim() : "",
    customer: {
      company_name: typeof body.company === "string" ? body.company.trim() : "",
      first_name: firstName,
      last_name: lastName,
      position: "",
      phone: phone.replace(/[^\d]/g, ""),
      email: email,
      email2: "",
      address: typeof body.address === "string" ? body.address.trim() : "",
      service_address: typeof body.address === "string" ? body.address.trim() : "",
      notes: buildNotes(body),
    },
    number_of_quotes: "1",
    utm_source: typeof body.utm_source === "string" ? body.utm_source.slice(0, 255) : "",
  };

  try {
    const crmResponse = await fetch(CRM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const text = await crmResponse.text();

    if (!crmResponse.ok) {
      res.status(502).json({ error: "CRM submission failed" });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(502).json({ error: "CRM submission failed" });
  }
};

function buildNotes(body) {
  const parts = [];
  if (body.sqft) parts.push(`Sq ft: ${String(body.sqft).trim()}`);
  if (body.service) parts.push(`Service: ${String(body.service).trim()}`);
  if (body.notes) parts.push(String(body.notes).trim());
  return parts.join(" | ").slice(0, 2000);
}
