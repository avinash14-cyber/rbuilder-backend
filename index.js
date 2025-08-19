// import cors
const cors = require('cors');

// import json-server
const jsonServer=require('json-server');
// create our server using json server

const server=jsonServer.create();
// create a middleware

const middleWare= jsonServer.defaults();
// setup routes
const route=jsonServer.router("db.json");
// Implementing use
server.use(cors())
server.use(middleWare)
server.use(route)
// create a port
const PORT=process.env.PORT || 3000

// start server
server.listen(PORT,()=>{
  console.log("Server running in port",PORT);
  
})