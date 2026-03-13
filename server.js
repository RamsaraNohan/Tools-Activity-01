//port config
const port = 3001;

//express config
const exp = require('express');

//config the server application 
const app = exp();

// const name = "Nohan";
// const batch = "24.3";

let name = "Nohan";
let batch = "24.3";

app.get("/api/HI",(req,res)=>{
    res.json({messsage:"Hello"});
    
})

//old
app.listen(port,()=>{
    console.log(`Server started at Port: ${port}`);
    console.log(name);
    console.log(batch);
    
});

// //new way
// app.listen(port);


