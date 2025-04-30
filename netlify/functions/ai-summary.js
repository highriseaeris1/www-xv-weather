// ini adalah netlify serverless function yang berfungsi sebagai backend
// untuk berinteraksi dengan google gemini api.

// mengimpor library google generative ai
const { GoogleGenerativeAI } = require("@google/generative-ai");

// fungsi handler utama yang akan dieksekusi oleh netlify saat endpoint ini dipanggil
exports.handler = async function(event, context) {
  // dapatkan kunci api gemini yang dirotasi
  const apiKey = getRotatedApiKey();
  // jika tidak ada kunci api yang tersedia di environment variables
  if (!apiKey) {
    console.error("Tidak ada kunci API Gemini yang tersedia.");
    return {
      statusCode: 500, // internal server error
      body: JSON.stringify({ error: "Tidak ada kunci API Gemini yang tersedia" }),
    };
  }

  // inisialisasi instance google generative ai dengan kunci api
  const genAI = new GoogleGenerativeAI(apiKey);
  // dapatkan model generatif yang diinginkan (gemini-1.5-flash adalah pilihan yang cepat dan efisien)
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // updated model

  // parse data cuaca yang dikirim dari frontend (ada di body request)
  const weatherData = JSON.parse(event.body);
  const city = weatherData.name; // ambil nama kota dari data cuaca

  // buat prompt untuk dikirim ke gemini
  const prompt = `Berikut adalah data cuaca dari OpenWeatherMap API untuk kota ${city}.
  Tolong buat ringkasan cuaca dalam Bahasa Indonesia berdasarkan data ini, maksimal 4 kalimat dan jangan terlalu panjang.
  Sertakan juga rekomendasi singkat untuk pengguna terkait cuaca saat ini (misal: pakaian, hidrasi, tabir surya, dll.).
  Data:
  ${JSON.stringify(weatherData)}`; // sertakan data cuaca lengkap dalam format json string

  try {
    // panggil api gemini untuk menghasilkan konten berdasarkan prompt
    const result = await model.generateContent(prompt);
    // ekstrak teks respons dari hasil
    const responseText = result.response.text(); // updated response access

    // kirim respons sukses (status 200) kembali ke frontend
    return {
      statusCode: 200,
      body: JSON.stringify({ summary: responseText }), // kirim ringkasan dalam format json
    };
  } catch (error) {
    // tangani jika terjadi error saat memanggil api gemini
    console.error("Error saat memanggil Gemini API:", error);
    return {
      statusCode: 500, // internal server error
      body: JSON.stringify({ error: "Gagal menghasilkan ringkasan AI", details: error.message }),
    };
  }
};

/**
 * @description fungsi untuk mendapatkan salah satu kunci api gemini secara acak
 *              dari environment variables (GEMINI_API_KEY_1, GEMINI_API_KEY_2, dst.).
 *              ini berguna untuk merotasi kunci dan menghindari limit rate.
 * @returns {string | null} kunci api atau null jika tidak ada.
 */

function getRotatedApiKey() {
  const keys = []; // array untuk menyimpan kunci yang valid
  // coba ambil kunci dari env var GEMINI_API_KEY_1 sampai GEMINI_API_KEY_5
  for (let i = 1; i <= 5; i++) {
    const key = process.env[`GEMINI_API_KEY_${i}`];
    if (key) { // jika kunci ada (tidak undefined atau string kosong)
      keys.push(key); // tambahkan ke array
    }
  }

  // jika tidak ada kunci yang ditemukan
  if (keys.length === 0) {
    return null;
  }

  // pilih index acak dari array kunci
  const randomIndex = Math.floor(Math.random() * keys.length);
  // kembalikan kunci pada index acak tersebut
  return keys[randomIndex];
}