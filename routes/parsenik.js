const express=require('express'); const router=express.Router();
const provinces={
 '11':'Aceh','12':'Sumatera Utara','13':'Sumatera Barat','14':'Riau','15':'Jambi','16':'Sumatera Selatan','17':'Bengkulu','18':'Lampung','19':'Kepulauan Bangka Belitung','21':'Kepulauan Riau',
 '31':'DKI Jakarta','32':'Jawa Barat','33':'Jawa Tengah','34':'DI Yogyakarta','35':'Jawa Timur','36':'Banten',
 '51':'Bali','52':'Nusa Tenggara Barat','53':'Nusa Tenggara Timur','61':'Kalimantan Barat','62':'Kalimantan Tengah','63':'Kalimantan Selatan','64':'Kalimantan Timur','65':'Kalimantan Utara',
 '71':'Sulawesi Utara','72':'Sulawesi Tengah','73':'Sulawesi Selatan','74':'Sulawesi Tenggara','75':'Gorontalo','76':'Sulawesi Barat','81':'Maluku','82':'Maluku Utara','91':'Papua','92':'Papua Barat'
};
router.get('/',(req,res)=>{
 const raw=String(req.query.nik||req.query.n||'').trim(); const nik=raw.replace(/\D/g,'');
 if(!/^\d{16}$/.test(nik)) return res.status(400).json({status:false,message:'NIK harus terdiri dari tepat 16 digit.'});
 const provinceCode=nik.slice(0,2), districtCode=nik.slice(2,4), subdistrictCode=nik.slice(4,6);
 const encodedDay=Number(nik.slice(6,8)), month=Number(nik.slice(8,10)), yy=Number(nik.slice(10,12));
 const female=encodedDay>40, day=female?encodedDay-40:encodedDay;
 const now=new Date(); let year=yy+(yy>now.getFullYear()%100?1900:2000);
 const birth=new Date(Date.UTC(year,month-1,day));
 const dateValid=month>=1&&month<=12&&day>=1&&birth.getUTCFullYear()===year&&birth.getUTCMonth()===month-1&&birth.getUTCDate()===day&&birth<=now;
 let age=null; if(dateValid){age=now.getUTCFullYear()-year; if(now.getUTCMonth()<month-1||(now.getUTCMonth()===month-1&&now.getUTCDate()<day)) age--;}
 const province=provinces[provinceCode]||null;
 res.json({status:true,creator:'Kuroz4ph',result:{nik:{masked:nik.slice(0,6)+'••••••••••',length:16,format_valid:true},demographic:{gender:dateValid?(female?'Perempuan':'Laki-laki'):null,birth_date:dateValid?birth.toISOString().slice(0,10):null,age},administrative_code:{province_code:provinceCode,province,district_code:districtCode,subdistrict_code:subdistrictCode},validation:{date_valid:dateValid,province_code_known:Boolean(province),overall_format_valid:true,government_verified:false}},notice:'Hasil ini hanya pembacaan pola NIK, bukan verifikasi Dukcapil. Jangan kirim atau bagikan NIK orang lain tanpa izin.'});
}); module.exports=router;
