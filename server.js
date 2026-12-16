const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req,res)=> res.json({ok:true, app:"AK DOW"}));

app.get('/api/info', (req,res)=>{
  const url = req.query.url;
  if(!url) return res.json({error:"no url"});
  exec(`yt-dlp -j "${url}"`, {maxBuffer: 1024*1024*10}, (err, stdout)=>{
    if(err) return res.json({error:"video not found"});
    try{
      const d = JSON.parse(stdout);
      res.json({title:d.title, thumbnail:d.thumbnail, duration:d.duration, formats:[{quality:"720p"},{quality:"360p"},{quality:"MP3"}]});
    }catch(e){ res.json({error:"parse error"}); }
  });
});

app.listen(process.env.PORT || 3000, ()=> console.log("AK DOW running"));
