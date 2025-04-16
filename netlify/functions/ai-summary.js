/* --- START OF FILE netlify/functions/ai-summary.js --- */
// netlify/functions/ai-summary.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async function(event, context) {
  const apiKey = getRotatedApiKey(); // Get rotated API key
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "No Gemini API keys available" }),
    };
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  // Use the new method to obtain the generative model
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  // Optional: Debugging step to list available models
  // try {
  //   const models = await genAI.listModels();
  //   console.log("Available models:", models);
  // } catch (listError) {
  //   console.error("Error listing models:", listError);
  // }

  const weatherData = JSON.parse(event.body);
  const city = weatherData.name;

  const prompt = `Berikut adalah data cuaca dari OpenWeatherMap API untuk kota ${city}, mohon untuk buat summary cuaca dalam bahasa Indonesia berdasarkan data yang ada, maksimal 4 kalimat dan tidak boleh terlalu panjang. Kemudian berikan juga rekomendasi kepada pengguna tentang apa yang harus dilakukan, berkaitan dengan cuaca saat ini, seperti pakaian apa yang harus dipakai, kapan harus minum, memakai tabir surya, dsb.:
  ${JSON.stringify(weatherData)}`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    return {
      statusCode: 200,
      body: JSON.stringify({ summary: responseText }),
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to generate AI summary", details: error.message }),
    };
  }
};

function getRotatedApiKey() {
  const keys = [];
  for (let i = 1; i <= 5; i++) {
    const key = process.env[`GEMINI_API_KEY_${i}`];
    if (key) {
      keys.push(key);
    }
  }

  if (keys.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * keys.length);
  return keys[randomIndex];
}
/* --- END OF FILE netlify/functions/ai-summary.js --- */
