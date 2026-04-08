const express=require('express');
const cors=require('cors');
const app=express();
app.use(express.json());
app.use(cors());
app.get("/api/data",(req,res)=>{
    res.json({
        "name":"arun",
        "age":20
    });
});
app.listen(5000,()=>{
    console.log("server running")
});
