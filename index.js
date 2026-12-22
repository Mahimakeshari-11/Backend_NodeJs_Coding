//Creation of HTTP Server
const http = require('http');

const server = http.createServer((req,res)=>{
    //routing
    if(req.url === "/"){
        res.end("Server is responding from port 4000");
    }
    else if(req.url === "/about"){
        res.end("This is my about page");
    }
    else if(req.url === "/contact"){
        res.end("This is our contact page");
    }
    else if(req.url === "/dashboard"){
        res.end("This is Our DashBoard");
    }
    else{
        res.end("An Error Occured");
    }
});

//Server will listen at port 4000 (default 80)
server.listen(4000,()=>{
    console.log("Server is listening at port number 4000");
});



