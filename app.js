
// console.log("Hllo node js.....!!")
// console.log(thiscode .console)


//-------------------------------------------------------------------------------------------------
// const http = require("http");
// const server = http.createServer((req,res)=>{
//     res.write("server is start")
//     res.end()
// })
// server.listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//---------------------(Simple server create by node)----------------------------------------------

// const http = require("http");                         //code module ka non-global hai.
// const server = http.createServer((req,res)=>{
//     res.end("hello form node")
// })
// server.listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//------------------Not create a variable---------------------------------------------------------------------
//  const http = require("http");                         //code module ka non-global hai.
// http.createServer((req,res)=>{
//     res.end("hello form node")
// })
// .listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//--------parametrized route
//-------------(multiple url is access the server)----------------------------------------------

// const http = require("http");
//  http.createServer((req,res)=>{
//     if(req.url === "/"){
//     res.write("Welcome to Home Page");
//     }
//     else if(req.url === "/about"){
//     res.write("This is about Page");
//     }
//     else if(req.url === "/contact"){
//     res.write("This is contact Page");
//     }
//     else if(req.url === "/services"){
//     res.write("This is services Page");
//     }
//     else if(req.url === "/blog"){
//     res.write("Blog Page");
//     }
//    else if(req.url === "/help"){
//     res.write("Help Page");
//     }
//     else{
//         res.write("404 Page Not Found");
//     }
//     res.end();
// })
// .listen(3000);
// console.log("server running is port 3000");


//-----------------------------User Dynamic Code (create the server)------------------------------------------------------

// const http = require("http");
//  http.createServer((req,res)=>{

//     //check url starts with user
//     if(req.url.startsWith("/user/")){

//         //number nikal lo
//     const id = req.url.split("/")[2]
//     res.write("user id is" + id)
//     }
//     else{
//         res.write("Page Not found")
//     }
//     res.end()
// }).listen(3000)
// console.log("server running is port 3000");


//----------------------------Node start 2 se hoti hai-----------------------------------------------------------------------------------
// console.log(process);
// console.log(process.argv)                  //ye console ek package hai(ye package global hai hame isme kuch install nahi karana padatha hai)
// console.log(process.argv[2])
// console.log(process.argv[3])

// let num1 = Number(process.argv[2]);
// let num2 = Number(process.argv[3]);
// let sum = num1+num2;
// console.log(sum)


// let [,,a,b] = process.argv
// let sum = Number(a)+Number(b)
// console.log(sum)

//============================(08/02/2026)===========================================================================================

// console.log(__dirname);                   //kiss folder ke andhar ho vo batata hai.
// console.log(__filename);                  //kiss folder ke andhar ho vo batata hai & with file name.

// const fs = require('fs');
// const path = require('path');                          //Path ek module hai
// const pathDir = path.join(__dirname,"curd");
// const filePath = `${pathDir}/demo2.txt`
// console.log(filePath);
// fs.writeFileSync(filePath,"this is crud")        //Error hai abhi



//=============================(14/02/2026)=====================================================================================================

// const fs = require("fs");

// fs.writeFile("data.txt", "Hello from Node.js", (err) => {
//   if (err) {
//     console.log("Error:", err);
//   } else {
//     console.log("File created and content written!");
//   }
// });

//-------------------------------------------------------------------------------------------------------------------------------------

// const fs = require('fs')
// const path = require('path')
// const filename = process.argv[2]
// const content = process.argv[3]
// const pathDir = path.join(__dirname,"crud");
// const filepath = `${pathDir}/${filename}`
// console.log(filepath);
// fs.writeFileSync(filepath,content)

//------------------------------------create a write---------------------------------------------------------
// const fs = require('fs')
// const path = require('path')
// const filename = process.argv[2]
// const pathDir = path.join(__dirname,"crud");
// const filepath = `${pathDir}/${filename}`
// console.log(filepath);
// fs.writeFileSync(filepath,content)
// fs.readFile(filepath,'utf8',(err,item)=>{
//     console.log(item)
// })

//-------------------------Check the even or odd number-----------------------------------------------------------------------------------

// const num = process.argv[2];                             //string create karta hai

// if (!num) {
//   console.log("Please enter a number");
//   return;
// }

// if (num % 2 === 0) {
//   console.log("Even Number");
// } else {
//   console.log("Odd Number");
//}

//------------------------Print the table---------------------------------------------------------------------------------
//  const num = Number(process.argv[2]);  
//  for(let i=1; i<=10; i++)
//  {
//     console.log(`${num} x ${i}= ${num*i}`)
//  }

//------------------------------------create the username  & password---------------------------------------------------------------------

const username = process.argv[2];  
const password = process.argv[3];  

if(username === "admin" && password === "1234" )
{
    console.log("Login Successfully")
}else{
    console.log("Invalid credentials")
}