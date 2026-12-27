const express = require('express');
const router = express.Router();
const prefixMap = { '0811':'Telkomsel','0812':'Telkomsel','0813':'Telkomsel','0821':'Telkomsel','0822':'Telkomsel','0823':'Telkomsel','0851':'Telkomsel','0852':'Telkomsel','0853':'Telkomsel','0814':'Indosat','0815':'Indosat','0816':'Indosat','0855':'Indosat','0856':'Indosat','0857':'Indosat','0858':'Indosat','0817':'XL','0818':'XL','0819':'XL','0859':'XL','0877':'XL','0878':'XL','0895':'Tri','0896':'Tri','0897':'Tri','0898':'Tri','0899':'Tri','0881':'Smartfren','0882':'Smartfren','0883':'Smartfren','0884':'Smartfren','0885':'Smartfren','0886':'Smartfren','0887':'Smartfren','0888':'Smartfren','0889':'Smartfren' };
router.get('/', (req,res) => {
 const raw=String(req.query.phone||req.query.p||'').trim(); let phone=raw.replace(/[\s().-]/g,'');
 if(phone.startsWith('+62')) phone='0'+phone.slice(3); else if(phone.startsWith('62')) phone='0'+phone.slice(2);
 if(!/^08\d{8,11}$/.test(phone)) return res.status(400).json({status:false,message:'Masukkan nomor Indonesia valid (08xxxxxxxxxx atau +628xxxxxxxxxx).'});
 const prefix=phone.slice(0,4), operator=prefixMap[prefix];
 if(!operator) return res.status(404).json({status:false,message:'Prefix tidak dikenali.',prefix});
 res.status(200).json({status:true,creator:'Kuroz4ph',message:'Nomor berhasil dianalisis. Lokasi perangkat tidak dapat ditentukan dari nomor telepon saja.',result:{phone_masked:phone.slice(0,4)+'•'.repeat(Math.max(0,phone.length-7))+phone.slice(-3),operator,prefix,country:'Indonesia',country_code:'+62',tracking:{available:false,reason:'Pelacakan lokasi memerlukan persetujuan pemilik perangkat dan data lokasi yang dibagikan langsung oleh perangkat.'}},timestamp:new Date().toISOString()});
});
module.exports=router;
