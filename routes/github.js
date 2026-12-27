const express=require('express'); const axios=require('axios'); const router=express.Router();
router.get('/',async(req,res)=>{
 const user=String(req.query.user||'').trim(); const page=Math.max(1,Math.min(10,Number(req.query.page)||1)); const per_page=Math.max(1,Math.min(100,Number(req.query.limit)||20));
 if(!/^[a-zA-Z0-9-]{1,39}$/.test(user)) return res.status(400).json({status:false,message:'Username GitHub tidak valid.'});
 try { const r=await axios.get(`https://api.github.com/users/${encodeURIComponent(user)}/repos`,{params:{sort:'updated',direction:'desc',page,per_page},headers:{'User-Agent':'KUROZ4PH-API/3.0','Accept':'application/vnd.github+json'},timeout:10000});
 const result=r.data.map(x=>({name:x.name,full_name:x.full_name,description:x.description,private:x.private,fork:x.fork,language:x.language,stars:x.stargazers_count,forks:x.forks_count,open_issues:x.open_issues_count,updated_at:x.updated_at,url:x.html_url}));
 res.json({status:true,creator:'Kuroz4ph',source:'GitHub REST API',user,page,count:result.length,result});
 } catch(e){res.status(e.response?.status===404?404:502).json({status:false,message:e.response?.status===404?'User GitHub tidak ditemukan.':'GitHub API sedang tidak tersedia atau rate limit tercapai.'});}
}); module.exports=router;
