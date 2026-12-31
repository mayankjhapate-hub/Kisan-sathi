module.exports = async function diagnose(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Gemini API is not configured. GEMINI_API_KEY is missing."
    });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch (error) {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  const crop = typeof body.crop === "string" ? body.crop.trim() : "";
  const symptoms = Array.isArray(body.symptoms)
    ? body.symptoms.map(function (symptom) { return String(symptom).trim(); }).filter(Boolean)
    : [];
  const language = body.language === "hi" ? "hi" : "en";
  const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
  const imageMimeType = typeof body.imageMimeType === "string" ? body.imageMimeType : "";

  if (!crop || !symptoms.length) {
    return res.status(400).json({
      error: "Crop and at least one symptom are required."
    });
  }

  if (imageBase64 && imageMimeType !== "image/jpeg") {
    return res.status(400).json({
      error: "The optional image must use image/jpeg format."
    });
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) + ":generateContent";
  const selectedLanguage = language === "hi"
    ? "Hindi"
    : "English";
  const prompt =
    "You are a cautious agricultural information assistant for small farmers. " +
    "Respond only in " + selectedLanguage + ". " +
    "Analyze the following unconfirmed crop observation: crop='" + crop +
    "', symptoms=" + JSON.stringify(symptoms) + ". " +
    "Give brief, safe, farmer-friendly possibilities, an urgency level (low, medium, or high), " +
    "and general field care steps. Do not diagnose with certainty. " +
    "Do not give exact pesticide names, mixing instructions, or exact dosages. " +
    "Include a reminder to verify the result with a local KVK or qualified agricultural expert. " +
    "Return valid JSON with this shape: " +
    '{"possibilities":["..."],"urgency":"low|medium|high","careSteps":["..."],"expertReminder":"..."}';

  const parts = [{ text: prompt }];
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64
      }
    });
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: parts }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json"
        }
      })
    });

    const responseText = await response.text();
    if (!response.ok) {
      let upstreamMessage = "Gemini API request failed.";
      try {
        const upstream = JSON.parse(responseText);
        if (upstream.error && upstream.error.message) {
          upstreamMessage = upstream.error.message;
        }
      } catch (error) {}
      return res.status(502).json({
        error: "Gemini API call failed.",
        detail: upstreamMessage
      });
    }

    let geminiData;
    try {
      geminiData = JSON.parse(responseText);
    } catch (error) {
      return res.status(502).json({ error: "Gemini returned an invalid response." });
    }

    const text = geminiData.candidates &&
      geminiData.candidates[0] &&
      geminiData.candidates[0].content &&
      geminiData.candidates[0].content.parts &&
      geminiData.candidates[0].content.parts
        .map(function (part) { return part.text || ""; })
        .join("\n");

    if (!text) {
      return res.status(502).json({ error: "Gemini returned no diagnosis guidance." });
    }

    let diagnosis;
    try {
      const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      diagnosis = JSON.parse(cleaned);
    } catch (error) {
      diagnosis = {
        possibilities: [text],
        urgency: "medium",
        careSteps: [],
        expertReminder: language === "hi"
          ? "नतीजे की पुष्टि स्थानीय KVK या योग्य कृषि विशेषज्ञ से करें।"
          : "Verify this result with your local KVK or a qualified agriculture expert."
      };
    }

    return res.status(200).json({
      possibilities: Array.isArray(diagnosis.possibilities) ? diagnosis.possibilities : [],
      urgency: ["low", "medium", "high"].indexOf(diagnosis.urgency) !== -1
        ? diagnosis.urgency
        : "medium",
      careSteps: Array.isArray(diagnosis.careSteps) ? diagnosis.careSteps : [],
      expertReminder: typeof diagnosis.expertReminder === "string"
        ? diagnosis.expertReminder
        : ""
    });
  } catch (error) {
    return res.status(502).json({
      error: "Gemini API call failed.",
      detail: "Could not reach the Gemini service."
    });
  }
};
