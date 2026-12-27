const express = require('express');
const axios = require('axios');
const router = express.Router();
const http = axios.create({ timeout: 10000, headers: { 'User-Agent': 'KUROZ4PH-API/3.0' } });
router.get('/', async (req, res) => {
  const city = String(req.query.city || req.query.q || '').trim();
  if (!city || city.length > 100) return res.status(400).json({ status:false, message:'Parameter city wajib diisi (maksimal 100 karakter).' });
  try {
    const geo = await http.get('https://geocoding-api.open-meteo.com/v1/search', { params:{ name:city, count:1, language:'id', format:'json' } });
    const place = geo.data.results?.[0];
    if (!place) return res.status(404).json({ status:false, message:'Kota tidak ditemukan.' });
    const wx = await http.get('https://api.open-meteo.com/v1/forecast', { params:{ latitude:place.latitude, longitude:place.longitude, current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m', daily:'temperature_2m_max,temperature_2m_min,precipitation_probability_max', timezone:'auto', forecast_days:3 } });
    res.json({ status:true, creator:'Kuroz4ph', source:'Open-Meteo', location:{ name:place.name, admin:place.admin1 || null, country:place.country, latitude:place.latitude, longitude:place.longitude, timezone:wx.data.timezone }, current:wx.data.current, daily:wx.data.daily, updated_at:wx.data.current?.time || null });
  } catch (e) { res.status(502).json({ status:false, message:'Layanan cuaca sedang tidak tersedia.', detail: process.env.NODE_ENV === 'development' ? e.message : undefined }); }
});
module.exports = router;
