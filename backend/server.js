require('dotenv').config()
const app=require('./src/app')
const connectToDB = require('./src/config/database')
const {initSocketServer} = require('./src/socket/server.socket')
const { createServer } = require("http");
const PORT=process.env.PORT

connectToDB()

const httpServer = createServer(app);
initSocketServer(httpServer)


httpServer.listen(PORT,()=>{
   console.log(`server is running on port ${PORT}`)
})