module.exports = async function shops(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Google Maps API is not configured. GOOGLE_MAPS_API_KEY is missing."
    });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch (error) {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  const location = typeof body.location === "string" ? body.location.trim() : "";
  const latitude = Number(body.lat);
  const longitude = Number(body.lng);
  const hasCoordinates = Number.isFinite(latitude) && Number.isFinite(longitude) &&
    latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
  const language = body.language === "hi" ? "hi" : "en";

  if (!location && !hasCoordinates) {
    return res.status(400).json({
      error: "Location text or latitude and longitude are required."
    });
  }

  const placeLanguage = language === "hi" ? "hi" : "en";
  const categoryLabels = language === "hi"
    ? ["कृषि सेवा केंद्र", "बीज और खाद की दुकान", "कृषि विज्ञान केंद्र"]
    : ["Krishi Seva Kendra", "seed fertilizer shop", "Krishi Vigyan Kendra"];
  const endpoint = "https://places.googleapis.com/v1/places:searchText";
  const found = [];

  try {
    for (let index = 0; index < categoryLabels.length; index += 1) {
      const textQuery = location
        ? categoryLabels[index] + " near " + location
        : categoryLabels[index];
      const searchBody = {
        textQuery: textQuery,
        languageCode: placeLanguage,
        maxResultCount: 5
      };

      if (hasCoordinates) {
        searchBody.locationBias = {
          circle: {
            center: { latitude: latitude, longitude: longitude },
            radius: 25000
          }
        };
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.rating,places.googleMapsUri"
        },
        body: JSON.stringify(searchBody)
      });

      const responseText = await response.text();
      if (!response.ok) {
        let detail = "Google Places API request failed.";
        try {
          const googleError = JSON.parse(responseText);
          detail = googleError.error && googleError.error.message
            ? googleError.error.message
            : detail;
        } catch (error) {}
        return res.status(502).json({
          error: "Google Maps Places API call failed.",
          detail: detail
        });
      }

      let placesData;
      try {
        placesData = JSON.parse(responseText);
      } catch (error) {
        return res.status(502).json({
          error: "Google Maps Places API returned an invalid response."
        });
      }

      (placesData.places || []).forEach(function (place) {
        const name = place.displayName && place.displayName.text
          ? place.displayName.text
          : "";
        if (!name) {
          return;
        }
        const key = (place.googleMapsUri || name + "|" + (place.formattedAddress || "")).toLowerCase();
        if (!found.some(function (item) { return item.key === key; })) {
          found.push({
            key: key,
            name: name,
            address: typeof place.formattedAddress === "string" ? place.formattedAddress : "",
            rating: typeof place.rating === "number" ? place.rating : null,
            googleMapsUri: typeof place.googleMapsUri === "string" ? place.googleMapsUri : ""
          });
        }
      });
    }

    const results = found.slice(0, 15).map(function (item) {
      return {
        name: item.name,
        address: item.address,
        rating: item.rating,
        googleMapsUri: item.googleMapsUri
      };
    });
    return res.status(200).json({ results: results });
  } catch (error) {
    return res.status(502).json({
      error: "Google Maps Places API call failed.",
      detail: "Could not reach the Google Places service."
    });
  }
};
