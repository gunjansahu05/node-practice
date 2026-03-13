const http = require("http");
const argv = process.argv;
const port = argv[2];
const fs = require("fs");

const server = http.createServer((req,resp)=>{

      fs.readFile('hello.html','utf-8',(err,data)=>{
          if(err){
            resp.writeHead(500,{"content-Type":"text/plain"});
            resp.end("internal server error")
            return
          }
          else{
            resp.writeHead(200,{"content-Type":"text/html"})
            resp.write(data);
            resp.end();
          }
      })
      fs.readFile('hello.css','utf-8',(err,data)=>{
        resp.writeHead(200,{"Content-Type":"text/css"});
            resp.end(data);
      })
})

server.listen(port,()=>{
    console.log(`server running on port ${port}`)
})

