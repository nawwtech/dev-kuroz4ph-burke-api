const express = require('express');
const axios = require('axios');
const router = express.Router();
router.get('/', async (req,res) => {
  const from = String(req.query.from || 'USD').toUpperCase();
  const to = String(req.query.to || 'IDR').toUpperCase();
  const amount = Number(req.query.amount || 1);
  if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to) || !Number.isFinite(amount) || amount <= 0 || amount > 1e12) return res.status(400).json({ status:false, message:'Gunakan from/to kode ISO 4217 dan amount positif.' });
  try {
    const r = await axios.get(`https://api.frankfurter.app/latest?from=${from}&to=${to}`, { timeout:10000 });
    const rate = r.data.rates?.[to];
    if (!rate) return res.status(404).json({ status:false, message:'Mata uang tidak didukung.' });
    res.json({ status:true, creator:'Kuroz4ph', source:'Frankfurter', date:r.data.date, from, to, amount, rate, result:Number((amount*rate).toFixed(6)) });
  } catch(e) { res.status(502).json({ status:false, message:'Kurs gagal diambil. Periksa kode mata uang.' }); }
});
module.exports = router;
