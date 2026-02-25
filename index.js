const ex=require('express');
const path=require('path');
const app=ex();
const fs=require('fs');

app.use(ex.json());
app.use(ex.urlencoded({extended:true}));

app.use(ex.static(path.join(__dirname,'public')));


app.set('view engine','ejs');

app.get('/',(req,res)=>{
    
    fs.readdir('./files',(err,files)=>{
  
   res.render('index',{files:files});
})
   

})

app.post('/create',(req,res)=>{
fs.writeFile(`./files/${req.body.title.split(' ').join('_')}.txt`,
  req.body.details,(err)=>{
    if(err) res.send("no data.......");
  })
  res.redirect('/');
   
})
// reading the file 
app.get('/files/:filename',(req,res)=>{
    const filename=req.params.filename;
   fs.readFile(`./files/${filename}`, "utf-8", (err, data) => {
     res.render('show' ,
        {filename:filename, 
        filedata:data});
   })
   
})
app.listen(3000,)