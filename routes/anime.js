const express = require('express');
const axios = require('axios');
const router = express.Router();
router.get('/', async (req,res) => {
  const q = String(req.query.q || req.query.search || '').trim();
  if (!q || q.length > 100) return res.status(400).json({ status:false, message:'Parameter q wajib diisi (maksimal 100 karakter).' });
  try {
    const r = await axios.get('https://api.jikan.moe/v4/anime', { params:{ q, limit: Number(req.query.limit) || 10, sfw:true }, timeout:12000 });
    const result = (r.data.data || []).map(a => ({ mal_id:a.mal_id, title:a.title, title_english:a.title_english, type:a.type, episodes:a.episodes, status:a.status, score:a.score, synopsis:a.synopsis, url:a.url, image:a.images?.jpg?.image_url }));
    res.json({ status:true, creator:'Kuroz4ph', source:'Jikan / MyAnimeList', count:result.length, result });
  } catch(e) { res.status(502).json({ status:false, message:'Anime search sedang tidak tersedia.' }); }
});
router.get('/:id', async (req,res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ status:false, message:'ID anime harus angka.' });
  try { const r=await axios.get(`https://api.jikan.moe/v4/anime/${req.params.id}/full`,{timeout:10000}); res.json({status:true,creator:'Kuroz4ph',source:'Jikan / MyAnimeList',result:r.data.data}); }
  catch(e){ res.status(404).json({status:false,message:'Anime tidak ditemukan atau layanan sedang sibuk.'}); }
});
module.exports=router;
