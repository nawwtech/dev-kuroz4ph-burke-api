const express = require('express');
const router = express.Router();
const prefixes = {
  '0811':'Telkomsel','0812':'Telkomsel','0813':'Telkomsel','0821':'Telkomsel','0822':'Telkomsel','0823':'Telkomsel','0851':'Telkomsel','0852':'Telkomsel','0853':'Telkomsel',
  '0814':'Indosat','0815':'Indosat','0816':'Indosat','0855':'Indosat','0856':'Indosat','0857':'Indosat','0858':'Indosat',
  '0817':'XL','0818':'XL','0819':'XL','0859':'XL','0877':'XL','0878':'XL',
  '0895':'Tri','0896':'Tri','0897':'Tri','0898':'Tri','0899':'Tri',
  '0881':'Smartfren','0882':'Smartfren','0883':'Smartfren','0884':'Smartfren','0885':'Smartfren','0886':'Smartfren','0887':'Smartfren','0888':'Smartfren','0889':'Smartfren'
};
router.get('/', (req,res) => {
  const original=String(req.query.phone||req.query.p||'').trim();
  let clean=original.replace(/[\s().-]/g,'');
  if(clean.startsWith('+62')) clean='0'+clean.slice(3); else if(clean.startsWith('62')) clean='0'+clean.slice(2);
  if(!/^08\d{8,11}$/.test(clean)) return res.status(400).json({status:false,message:'Nomor harus format Indonesia 08xxxxxxxxxx atau +628xxxxxxxxxx (10–13 digit).'});
  const prefix=clean.slice(0,4), operator=prefixes[prefix];
  if(!operator) return res.status(404).json({status:false,message:'Prefix belum ada dalam database prefix yang dikenal.',prefix});
  const digits=clean.replace(/\D/g,'');
  res.json({status:true,creator:'Kuroz4ph',timestamp:new Date().toISOString(),phone:{masked:clean.slice(0,4)+'•'.repeat(Math.max(0,clean.length-7))+clean.slice(-3),normalized:clean,international:'+62'+clean.slice(1),length:clean.length,prefix,format_valid:true},operator:{name:operator,country:'Indonesia',country_code:'+62'},notes:['Operator ditentukan dari prefix awal; nomor dapat berpindah operator (MNP).','Endpoint ini tidak memeriksa apakah nomor aktif, terdaftar, atau dapat menerima SMS.']});
});
module.exports=router;
