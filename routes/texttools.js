const express=require('express'); const router=express.Router();
router.get('/',(req,res)=>{
 const text=String(req.query.text??''); const action=String(req.query.action||'length').toLowerCase();
 if(text.length>5000) return res.status(413).json({status:false,message:'Teks maksimal 5000 karakter.'});
 const actions={length:()=>({characters:[...text].length,words:text.trim()?text.trim().split(/\s+/).length:0,lines:text?text.split(/\r?\n/).length:0}),upper:()=>({result:text.toUpperCase()}),lower:()=>({result:text.toLowerCase()}),reverse:()=>({result:[...text].reverse().join('')}),capitalize:()=>({result:text.toLowerCase().replace(/\b\p{L}/gu,c=>c.toUpperCase())}),base64encode:()=>({result:Buffer.from(text,'utf8').toString('base64')}),base64decode:()=>({result:Buffer.from(text,'base64').toString('utf8')})};
 if(!actions[action]) return res.status(400).json({status:false,message:'Action: length, upper, lower, reverse, capitalize, base64encode, base64decode.'});
 try{res.json({status:true,creator:'Kuroz4ph',action,...actions[action]()});}catch(e){res.status(400).json({status:false,message:'Input tidak valid.'});}
}); module.exports=router;
