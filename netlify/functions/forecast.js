// fungsi netlify untuk mendapatkan data prakiraan cuaca 5 hari / 3 jam dari openweathermap

// mengimpor library node-fetch untuk melakukan http request dari serverless function
const fetch = require('node-fetch');

// fungsi handler utama yang akan dieksekusi oleh netlify
exports.handler = async function(event, context) {
  // ambil kunci api openweathermap dari environment variable (lebih aman)
  const apiKey = process.env.OPENWEATHERMAP_API_KEY;
  // ekstrak parameter query string (q=kota, atau lat & lon=koordinat)
  const { q, lat, lon } = event.queryStringParameters;
  let url = ''; // variabel untuk menyimpan url api openweathermap

  // validasi parameter: prioritaskan 'q' (nama kota) jika ada
  if (q !== undefined) { // cek apakah 'q' ada di query string
    if (q) { // cek apakah 'q' tidak kosong
      // buat url untuk pencarian berdasarkan nama kota
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(q)}&units=metric&appid=${apiKey}&lang=id`; // tambahkan lang=id
    }
  // jika 'q' tidak ada, cek apakah 'lat' dan 'lon' ada
  } else if (lat !== undefined && lon !== undefined) { // cek apakah 'lat' dan 'lon' ada
    if (lat && lon) { // cek apakah 'lat' dan 'lon' tidak kosong
      // buat url untuk pencarian berdasarkan koordinat
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}&lang=id`; // tambahkan lang=id
    }
  } else {
    // jika parameter tidak lengkap (tidak ada 'q' atau 'lat'&'lon')
    return {
      statusCode: 400, // bad request
      body: JSON.stringify({ error: "Parameter tidak lengkap (membutuhkan 'q' atau 'lat' dan 'lon')" })
    };
  }

    // jika url tidak berhasil dibuat (karena parameter ada tapi kosong)
  if (!url) {
      return {
          statusCode: 400,
          body: JSON.stringify({ error: "Parameter 'q' atau 'lat'/'lon' tidak boleh kosong" })
      };
  }


  try {
    // lakukan fetch ke api openweathermap
    const response = await fetch(url);

    // cek jika respons tidak ok (status bukan 2xx)
    if (!response.ok) {
      // kasus khusus jika kota tidak ditemukan (status 404)
      if (response.status === 404) {
        return {
          statusCode: 404, // not found
          body: JSON.stringify({ error: "Kota tidak ditemukan" })
        };
      }
      // untuk error lainnya, lempar error
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // jika respons ok, parse body sebagai json
    const data = await response.json();

    // kirim data kembali ke frontend dengan status 200 (ok)
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (err) {
    // tangani jika terjadi error saat fetch atau proses lainnya
    console.error("Error saat fetch forecast:", err);
    return {
      statusCode: 500, // internal server error
      body: JSON.stringify({ error: "Gagal mengambil data prakiraan", details: err.message })
    };
  }
};