const express=require('express');
const app=express();
const port=3000;
app.set('view engine','ejs');
app.get('/',(req,res)=>{
    console.log('početna stranica');
    res.send('početna stranica radi');
});
app.get('/kontakt',(req,res)=>{
    res.render('kontakt',{
        ime:'bozena',
        prezime:'copic',
        predmeti:['oop','alp']
    });
});

app.listen(port,()=>{
    console.log("Aplikacija radi na portu"+port);
});
