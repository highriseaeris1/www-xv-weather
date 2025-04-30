// fungsi netlify untuk mendapatkan data cuaca saat ini dari openweathermap

// mengimpor library node-fetch
const fetch = require('node-fetch');

// fungsi handler utama
exports.handler = async function(event, context) {
  // ambil kunci api dari environment variable
  const apiKey = process.env.OPENWEATHERMAP_API_KEY;
  // ekstrak parameter query string (q, lat, lon)
  const { q, lat, lon } = event.queryStringParameters;
  let url = ''; // variabel url api

  // validasi parameter (sama seperti forecast.js)
  if (q !== undefined) { // cek 'q'
    if (q) { // 'q' tidak kosong
      // url berdasarkan nama kota
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=metric&appid=${apiKey}&lang=id`; // tambahkan lang=id
    }
  } else if (lat !== undefined && lon !== undefined) { // cek 'lat' & 'lon'
    if (lat && lon) { // 'lat' & 'lon' tidak kosong
      // url berdasarkan koordinat
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}&lang=id`; // tambahkan lang=id
    }
  } else {
    // parameter tidak lengkap
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Parameter tidak lengkap (membutuhkan 'q' atau 'lat' dan 'lon')" })
    };
  }

  // jika url tidak berhasil dibuat
  if (!url) {
      return {
          statusCode: 400,
          body: JSON.stringify({ error: "Parameter 'q' atau 'lat'/'lon' tidak boleh kosong" })
      };
  }


  try {
    // lakukan fetch ke api openweathermap
    const response = await fetch(url);

    // cek jika respons tidak ok
    if (!response.ok) {
      // kasus khusus 404
      if (response.status === 404) {
        return {
          statusCode: 404,
          body: JSON.stringify({ error: "Kota tidak ditemukan" })
        };
      }
      // error lainnya
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // parse body json jika sukses
    const data = await response.json();

    // kirim data kembali ke frontend
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (err) {
    // tangani error
    console.error("Error saat fetch cuaca saat ini:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Gagal mengambil data cuaca saat ini", details: err.message })
    };
  }
};