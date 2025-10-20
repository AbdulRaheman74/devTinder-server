import express from 'express';

const app=express();

app.get('/',(re,res)=>{
    res.send("hello world");
})

app.listen(6060,()=>{
    console.log("server is running on port 6060");
})