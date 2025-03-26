// netlify/functions/weather.js
const fetch = require('node-fetch');

exports.handler = async function(event, context) {
  const apiKey = process.env.OPENWEATHERMAP_API_KEY; // Securely access API key from environment variables
  const { q, lat, lon } = event.queryStringParameters;
  let url = '';

  if (q !== undefined) { // Check if q is not undefined
    if (q) { // Check if q is not empty string
    url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=metric&appid=${apiKey}`;
    }
  } else if (lat !== undefined && lon !== undefined) { // Check if lat and lon are not undefined
    if (lat && lon) { // Check if lat and lon are not empty string/null/0 (if needed, depending on expected input)
     url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    }
  } else {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Parameter tidak lengkap" })
    };
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        return {
          statusCode: 404,
          body: JSON.stringify({ error: "Kota tidak ditemukan" })
        };
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (err) {
    console.error("Error current weather:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};