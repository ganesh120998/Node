const express = require('express');

const app = express();

app.use((req,res)=>{
    res.send("Hi there, welcome to my website");
});

app.listen(4444,()=>{
    console.log("Vanthutan Da");
})
