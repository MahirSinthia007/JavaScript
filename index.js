const fs = require("fs");



fs.readFile("./message.txt","utf-8",(err,data)=>{
    if(err) throw err; //callback function
    console.log(data);
});